import { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  formatReadableDate,
  getTodayIsoDate,
  resolveDepartmentLabel,
  validateAppointmentField,
  validateAppointmentForm,
} from '../utils/booking';
import { useLanguage } from '../i18n/LanguageContext';

const VISIT_TYPE_KEYS = ['consultation', 'followup', 'healthCheck'];

export default function AppointmentSection({
  selectedDepartmentId,
  selectedDoctorId,
  onDepartmentSelect,
  onDoctorSelect,
  focusTrigger,
}) {
  const { language, t, data } = useLanguage();
  const { departments, doctors, hospitalInfo } = data;
  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const nameInputRef = useRef(null);
  const phoneInputRef = useRef(null);
  const departmentSelectRef = useRef(null);
  const dateInputRef = useRef(null);

  const [formValues, setFormValues] = useState({
    patientName: '',
    phone: '',
    departmentId: selectedDepartmentId || departments[0].id,
    doctorId: selectedDoctorId || '',
    date: todayIso,
    visitType: VISIT_TYPE_KEYS[0],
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
    () => doctors.filter((doc) => doc.departmentId === formValues.departmentId),
    [doctors, formValues.departmentId]
  );

  const otherDoctors = useMemo(
    () => doctors.filter((doc) => doc.departmentId !== formValues.departmentId),
    [doctors, formValues.departmentId]
  );

  const selectedDoctor = useMemo(
    () => doctors.find((doc) => doc.id === formValues.doctorId) || null,
    [doctors, formValues.doctorId]
  );

  const selectedDepartmentName = useMemo(
    () => resolveDepartmentLabel(formValues.departmentId, language),
    [formValues.departmentId, language]
  );

  const handleFieldChange = (field, value) => {
    setSubmittedRecord(null);

    if (field === 'departmentId') {
      onDepartmentSelect?.(value);
      const stillMatches = doctors.some(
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
      const docObj = value ? doctors.find((d) => d.id === value) : null;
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
      patientName: formValues.patientName.trim(),
      phone: formValues.phone.trim(),
      departmentId: formValues.departmentId,
      doctorId: formValues.doctorId,
      date: formValues.date,
      visitType: formValues.visitType,
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFormValues({
      patientName: '',
      phone: '',
      departmentId: departments[0].id,
      doctorId: '',
      date: todayIso,
      visitType: VISIT_TYPE_KEYS[0],
    });
    setTouched({});
    setErrors({});
    onDepartmentSelect?.(departments[0].id);
    onDoctorSelect?.('');
  };

  const getErrorText = (field) => {
    const code = errors[field];
    return code ? t.appointment.errors[code] || '' : '';
  };

  const submittedDoctor = submittedRecord
    ? doctors.find((d) => d.id === submittedRecord.doctorId) || null
    : null;

  return (
    <section
      id="appointment"
      className="band band--ice"
      aria-labelledby="appointment-heading"
    >
      <div className="container booking-grid">
        <div className="booking-intro">
          <h2 id="appointment-heading">{t.appointment.title}</h2>
          <p className="lead">{t.appointment.lead}</p>

          <div className="booking-direct">
            <div className="booking-direct__item">
              <Phone size={18} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <h3>{t.appointment.telHeading}</h3>
                <p>
                  {t.appointment.telHoursBefore}{' '}
                  <a className="inline-tel num" href={hospitalInfo.phones.appointmentsHref}>
                    {t.appointment.telCallPrefix} {hospitalInfo.phones.appointmentsDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="booking-direct__item">
              <Calendar size={18} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <h3>{t.appointment.demoSubmitHeading}</h3>
                <p>{t.appointment.demoSubmitBody}</p>
              </div>
            </div>
          </div>

          {selectedDoctor && (
            <div className="booking-selection-note" role="status">
              <p>
                <strong>{t.appointment.selectedSpecialistLabel}</strong> {selectedDoctor.name} (
                {selectedDoctor.departmentName})
              </p>
              <p className="booking-selection-note__sub">
                {t.appointment.opdTimingLabel} {selectedDoctor.opdSchedule} |{' '}
                {t.appointment.sampleFeeLabel} {selectedDoctor.sampleFee}
              </p>
            </div>
          )}
        </div>

        <div className="booking-panel">
          <form className="booking-form" data-endpoint="" onSubmit={handleSubmit} noValidate>
            <div className="form-row-2">
              <div className="field">
                <label htmlFor="appt-name">
                  {t.appointment.patientNameLabel}{' '}
                  <span className="field__req">{t.appointment.requiredTag}</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="appt-name"
                  name="patientName"
                  type="text"
                  autoComplete="name"
                  placeholder={t.appointment.patientNamePlaceholder}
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
                  {getErrorText('patientName')}
                </p>
              </div>

              <div className="field">
                <label htmlFor="appt-phone">
                  {t.appointment.phoneLabel}{' '}
                  <span className="field__req">{t.appointment.requiredTag}</span>
                </label>
                <input
                  ref={phoneInputRef}
                  id="appt-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={t.appointment.phonePlaceholder}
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
                  {getErrorText('phone')}
                </p>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="appt-department">
                  {t.appointment.departmentLabel}{' '}
                  <span className="field__req">{t.appointment.requiredTag}</span>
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
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                  <optgroup label={t.appointment.alliedGroupLabel}>
                    <option value="oncology">{t.appointment.oncologyOption}</option>
                    <option value="emergency">{t.appointment.emergencyOption}</option>
                  </optgroup>
                </select>
                <p
                  id="appt-dept-help"
                  className={`field__help${errors.departmentId ? ' field__help--error' : ''}`}
                  aria-live="polite"
                >
                  {getErrorText('departmentId')}
                </p>
              </div>

              <div className="field">
                <label htmlFor="appt-doctor">{t.appointment.doctorLabel}</label>
                <select
                  id="appt-doctor"
                  name="doctorId"
                  value={formValues.doctorId}
                  onChange={(e) => handleFieldChange('doctorId', e.target.value)}
                >
                  <option value="">{t.appointment.anyDoctorOption}</option>
                  {departmentDoctors.length > 0 && (
                    <optgroup
                      label={`${selectedDepartmentName} — ${t.appointment.specialistsSuffix}`}
                    >
                      {departmentDoctors.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {doc.name}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  <optgroup label={t.appointment.otherDepartmentsGroup}>
                    {otherDoctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} ({doc.departmentName})
                      </option>
                    ))}
                  </optgroup>
                </select>
                <p className="field__help">{t.appointment.doctorHelp}</p>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="appt-date">
                  {t.appointment.dateLabel}{' '}
                  <span className="field__req">{t.appointment.requiredTag}</span>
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
                  {getErrorText('date')}
                </p>
              </div>

              <fieldset className="visit-fieldset">
                <legend className="visit-fieldset__legend">
                  {t.appointment.visitTypeLegend}
                </legend>
                <div className="seg-group">
                  {VISIT_TYPE_KEYS.map((key) => {
                    const inputId = `visit-${key}`;
                    return (
                      <div className="seg-item" key={key}>
                        <input
                          type="radio"
                          id={inputId}
                          name="visitType"
                          value={key}
                          checked={formValues.visitType === key}
                          onChange={(e) => handleFieldChange('visitType', e.target.value)}
                        />
                        <label htmlFor={inputId}>{t.appointment.visitTypes[key]}</label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="booking-form__actions">
              <button type="submit" className="btn">
                {t.appointment.submitBtn}
              </button>
              <a
                href={buildWhatsAppBookingUrl(formValues, language)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                <span>{t.appointment.whatsappBtn}</span>
              </a>
            </div>
          </form>

          {submittedRecord && (
            <div className="booking-preview" role="status" aria-live="polite">
              <div className="booking-preview__head">
                <CheckCircle2 size={20} strokeWidth={2} aria-hidden="true" />
                <div>
                  <h3>{t.appointment.previewHeading}</h3>
                  <p>{t.appointment.previewBody}</p>
                </div>
              </div>

              <dl className="booking-preview__list">
                <div>
                  <dt>{t.appointment.previewPatient}</dt>
                  <dd>{submittedRecord.patientName}</dd>
                </div>
                <div>
                  <dt>{t.appointment.previewPhone}</dt>
                  <dd className="num">{submittedRecord.phone}</dd>
                </div>
                <div>
                  <dt>{t.appointment.previewDepartment}</dt>
                  <dd>{resolveDepartmentLabel(submittedRecord.departmentId, language)}</dd>
                </div>
                <div>
                  <dt>{t.appointment.previewSpecialist}</dt>
                  <dd>
                    {submittedDoctor
                      ? submittedDoctor.name
                      : t.appointment.previewFirstAvailable}
                  </dd>
                </div>
                <div>
                  <dt>{t.appointment.previewVisitDate}</dt>
                  <dd>
                    {t.appointment.visitTypes[submittedRecord.visitType]},{' '}
                    {formatReadableDate(submittedRecord.date, language)}
                  </dd>
                </div>
              </dl>

              <div className="booking-preview__actions">
                <a
                  href={buildWhatsAppBookingUrl(submittedRecord, language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                >
                  <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{t.appointment.previewSendWhatsapp}</span>
                </a>
                <button type="button" className="btn btn--quiet" onClick={handleReset}>
                  <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
                  <span>{t.appointment.previewClear}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
