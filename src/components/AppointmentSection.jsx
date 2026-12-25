import { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';
import {
  buildWhatsAppBookingUrl,
  formatReadableDate,
  getTodayIsoDate,
  validateAppointmentField,
  validateAppointmentForm,
} from '../utils/booking';

const VISIT_TYPES = [
  'Consultation',
  'Follow-up',
  'Health Check',
];

export default function AppointmentSection({
  selectedDepartmentId,
  selectedDoctorId,
  onDepartmentSelect,
  onDoctorSelect,
  focusTrigger,
}) {
  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const nameInputRef = useRef(null);
  const phoneInputRef = useRef(null);
  const departmentSelectRef = useRef(null);
  const dateInputRef = useRef(null);

  const [formValues, setFormValues] = useState({
    patientName: '',
    phone: '',
    departmentId: selectedDepartmentId || DEPARTMENTS[0].id,
    doctorId: selectedDoctorId || '',
    date: todayIso,
    visitType: VISIT_TYPES[0],
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      departmentId: selectedDepartmentId || prev.departmentId,
      doctorId: selectedDoctorId || '',
    }));
    setSubmittedRecord(null);
  }, [selectedDepartmentId, selectedDoctorId]);

  useEffect(() => {
    if (focusTrigger > 0 && nameInputRef.current) {
      nameInputRef.current.focus({ preventScroll: true });
    }
  }, [focusTrigger]);

  const departmentDoctors = useMemo(
    () => DOCTORS.filter((doc) => doc.departmentId === formValues.departmentId),
    [formValues.departmentId]
  );

  const otherDoctors = useMemo(
    () => DOCTORS.filter((doc) => doc.departmentId !== formValues.departmentId),
    [formValues.departmentId]
  );

  const selectedDoctor = useMemo(
    () => DOCTORS.find((doc) => doc.id === formValues.doctorId) || null,
    [formValues.doctorId]
  );

  const selectedDepartment = useMemo(
    () => DEPARTMENTS.find((dept) => dept.id === formValues.departmentId) || DEPARTMENTS[0],
    [formValues.departmentId]
  );

  const handleFieldChange = (field, value) => {
    setSubmittedRecord(null);

    if (field === 'departmentId') {
      onDepartmentSelect?.(value);
      const stillMatches = DOCTORS.some(
        (doc) => doc.id === formValues.doctorId && doc.departmentId === value
      );
      if (!stillMatches) {
        onDoctorSelect?.('');
      }
      setFormValues((prev) => ({
        ...prev,
        departmentId: value,
        doctorId: stillMatches ? prev.doctorId : '',
      }));
    } else if (field === 'doctorId') {
      onDoctorSelect?.(value);
      const docObj = value ? DOCTORS.find((d) => d.id === value) : null;
      const switchedDept = docObj && docObj.departmentId !== formValues.departmentId;
      if (switchedDept) {
        onDepartmentSelect?.(docObj.departmentId);
      }
      setFormValues((prev) => ({
        ...prev,
        doctorId: value,
        departmentId: switchedDept ? docObj.departmentId : prev.departmentId,
      }));
    } else {
      setFormValues((prev) => ({
        ...prev,
        [field]: value,
      }));
    }

    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateAppointmentField(field, value, todayIso),
      }));
    }
  };

  const handleFieldBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateAppointmentField(field, formValues[field], todayIso),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateAppointmentForm(formValues);
    setTouched({
      patientName: true,
      phone: true,
      departmentId: true,
      date: true,
    });
    setErrors(validation.errors);

    if (!validation.isValid) {
      if (validation.errors.patientName) nameInputRef.current?.focus();
      else if (validation.errors.phone) phoneInputRef.current?.focus();
      else if (validation.errors.departmentId) departmentSelectRef.current?.focus();
      else if (validation.errors.date) dateInputRef.current?.focus();
      return;
    }

    setSubmittedRecord({
      ...formValues,
      departmentName: selectedDepartment.name,
      doctorName: selectedDoctor ? selectedDoctor.name : 'First available department specialist',
      whatsappUrl: buildWhatsAppBookingUrl(formValues),
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFormValues({
      patientName: '',
      phone: '',
      departmentId: DEPARTMENTS[0].id,
      doctorId: '',
      date: todayIso,
      visitType: VISIT_TYPES[0],
    });
    setTouched({});
    setErrors({});
    onDepartmentSelect?.(DEPARTMENTS[0].id);
    onDoctorSelect?.('');
  };

  return (
    <section
      id="appointment"
      className="band band--ice"
      aria-labelledby="appointment-heading"
    >
      <div className="container booking-grid">
        <div className="booking-intro">
          <h2 id="appointment-heading">Book an outpatient consultation</h2>
          <p className="lead">
            Select your department, preferred specialist, and consultation date. Form validation runs locally and prepares a pre-filled WhatsApp inquiry for this demonstration.
          </p>

          <div className="booking-direct">
            <div className="booking-direct__item">
              <Phone size={18} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <h3>Prefer telephone scheduling</h3>
                <p>
                  Outpatient desk open Monday to Saturday, 08:00 to 20:00.{' '}
                  <a className="inline-tel num" href={HOSPITAL_INFO.phones.appointmentsHref}>
                    Call {HOSPITAL_INFO.phones.appointmentsDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="booking-direct__item">
              <Calendar size={18} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <h3>Illustrative demo submission</h3>
                <p>
                  No live hospital system is connected. Validated requests generate a local summary preview and optional WhatsApp inquiry link.
                </p>
              </div>
            </div>
          </div>

          {selectedDoctor && (
            <div className="booking-selection-note" role="status">
              <p>
                <strong>Selected specialist:</strong> {selectedDoctor.name} ({selectedDoctor.departmentName})
              </p>
              <p className="booking-selection-note__sub">
                OPD timing: {selectedDoctor.opdSchedule} | Sample fee: {selectedDoctor.sampleFee}
              </p>
            </div>
          )}
        </div>

        <div className="booking-panel">
          <form className="booking-form" data-endpoint="" onSubmit={handleSubmit} noValidate>
            <div className="form-row-2">
              <div className="field">
                <label htmlFor="appt-name">
                  Patient name <span className="field__req">(required)</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="appt-name"
                  name="patientName"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name as on ID"
                  value={formValues.patientName}
                  aria-required="true"
                  aria-invalid={Boolean(errors.patientName)}
                  aria-describedby="appt-name-help"
                  onChange={(e) => handleFieldChange('patientName', e.target.value)}
                  onBlur={() => handleFieldBlur('patientName')}
                />
                <p
                  id="appt-name-help"
                  className={`field__help${errors.patientName ? ' field__help--error' : ''}`}
                  aria-live="polite"
                >
                  {errors.patientName || ''}
                </p>
              </div>

              <div className="field">
                <label htmlFor="appt-phone">
                  Phone number <span className="field__req">(required)</span>
                </label>
                <input
                  ref={phoneInputRef}
                  id="appt-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98000 12345"
                  value={formValues.phone}
                  aria-required="true"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby="appt-phone-help"
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  onBlur={() => handleFieldBlur('phone')}
                />
                <p
                  id="appt-phone-help"
                  className={`field__help${errors.phone ? ' field__help--error' : ''}`}
                  aria-live="polite"
                >
                  {errors.phone || ''}
                </p>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="appt-department">
                  Department <span className="field__req">(required)</span>
                </label>
                <select
                  ref={departmentSelectRef}
                  id="appt-department"
                  name="departmentId"
                  value={formValues.departmentId}
                  aria-required="true"
                  aria-invalid={Boolean(errors.departmentId)}
                  aria-describedby="appt-dept-help"
                  onChange={(e) => handleFieldChange('departmentId', e.target.value)}
                  onBlur={() => handleFieldBlur('departmentId')}
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                  <optgroup label="Allied &amp; Emergency Clinics">
                    <option value="oncology">Oncology &amp; Cancer Care</option>
                    <option value="emergency">Critical Care &amp; Emergency</option>
                  </optgroup>
                </select>
                <p
                  id="appt-dept-help"
                  className={`field__help${errors.departmentId ? ' field__help--error' : ''}`}
                  aria-live="polite"
                >
                  {errors.departmentId || ''}
                </p>
              </div>

              <div className="field">
                <label htmlFor="appt-doctor">Preferred doctor</label>
                <select
                  id="appt-doctor"
                  name="doctorId"
                  value={formValues.doctorId}
                  onChange={(e) => handleFieldChange('doctorId', e.target.value)}
                >
                  <option value="">Any available specialist</option>
                  {departmentDoctors.length > 0 && (
                    <optgroup label={`${selectedDepartment.name} Specialists`}>
                      {departmentDoctors.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {doc.name}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  <optgroup label="Other Clinical Departments">
                    {otherDoctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} ({doc.departmentName})
                      </option>
                    ))}
                  </optgroup>
                </select>
                <p className="field__help">
                  Optional: defaults to the earliest clinic slot.
                </p>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="appt-date">
                  Preferred date <span className="field__req">(required)</span>
                </label>
                <input
                  ref={dateInputRef}
                  id="appt-date"
                  name="date"
                  type="date"
                  min={todayIso}
                  value={formValues.date}
                  aria-required="true"
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby="appt-date-help"
                  onChange={(e) => handleFieldChange('date', e.target.value)}
                  onBlur={() => handleFieldBlur('date')}
                />
                <p
                  id="appt-date-help"
                  className={`field__help${errors.date ? ' field__help--error' : ''}`}
                  aria-live="polite"
                >
                  {errors.date || ''}
                </p>
              </div>

              <fieldset className="visit-fieldset">
                <legend className="visit-fieldset__legend">Visit type</legend>
                <div className="seg-group">
                  {VISIT_TYPES.map((type) => {
                    const inputId = `visit-${type.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                    return (
                      <div className="seg-item" key={type}>
                        <input
                          type="radio"
                          id={inputId}
                          name="visitType"
                          value={type}
                          checked={formValues.visitType === type}
                          onChange={(e) => handleFieldChange('visitType', e.target.value)}
                        />
                        <label htmlFor={inputId}>{type}</label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="booking-form__actions">
              <button type="submit" className="btn">
                Request appointment
              </button>
              <a
                href={buildWhatsAppBookingUrl(formValues)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
            </div>
          </form>

          {submittedRecord && (
            <div className="booking-preview" role="status" aria-live="polite">
              <div className="booking-preview__head">
                <CheckCircle2 size={20} strokeWidth={2} aria-hidden="true" />
                <div>
                  <h3>Illustrative appointment summary ready</h3>
                  <p>
                    Nothing was transmitted to a server: this demonstration validates locally and formats your WhatsApp request.
                  </p>
                </div>
              </div>

              <dl className="booking-preview__list">
                <div>
                  <dt>Patient</dt>
                  <dd>{submittedRecord.patientName}</dd>
                </div>
                <div>
                  <dt>Contact phone</dt>
                  <dd className="num">{submittedRecord.phone}</dd>
                </div>
                <div>
                  <dt>Department</dt>
                  <dd>{submittedRecord.departmentName}</dd>
                </div>
                <div>
                  <dt>Specialist</dt>
                  <dd>{submittedRecord.doctorName}</dd>
                </div>
                <div>
                  <dt>Visit &amp; date</dt>
                  <dd>
                    {submittedRecord.visitType}, {formatReadableDate(submittedRecord.date)}
                  </dd>
                </div>
              </dl>

              <div className="booking-preview__actions">
                <a
                  href={submittedRecord.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                >
                  <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <button type="button" className="btn btn--quiet" onClick={handleReset}>
                  <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Clear demo form</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
