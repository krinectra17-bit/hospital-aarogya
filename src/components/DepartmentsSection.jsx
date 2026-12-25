import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CalendarPlus,
  Clock,
  Eye,
  GraduationCap,
  MapPin,
  Stethoscope,
  X,
} from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '../data/hospitalData';
import { HOSPITAL_IMAGES } from '../data/hospitalImages';

export default function DepartmentsSection({
  onBookDepartment,
  onOpenDoctor,
}) {
  const [modalDeptId, setModalDeptId] = useState(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  const modalDept = DEPARTMENTS.find((dept) => dept.id === modalDeptId) || null;
  const leadDoctor = modalDept
    ? DOCTORS.find((doc) => doc.id === modalDept.leadDoctorId)
    : null;
  const modalImage = modalDept
    ? HOSPITAL_IMAGES[modalDept.imageKey] || HOSPITAL_IMAGES.cardiology
    : null;
  const modalBookingDoctorId =
    modalDept && !modalDept.availabilityNote ? leadDoctor?.id || '' : '';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalDept && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!modalDept && dialog.open) {
      dialog.close();
    }
  }, [modalDept]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      setModalDeptId(null);
    }
  };

  return (
    <section
      id="departments"
      className="band band--grey"
      aria-labelledby="departments-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="departments-heading">All Clinical Departments</h2>
          <p className="lead">
            Explore all eight clinical departments with integrated OPD days, morning and evening consultation timings, campus wing locations, consultant qualifications, and direct appointment booking.
          </p>
        </div>

        <div className="dept-all-grid">
          {DEPARTMENTS.map((dept) => (
            <article
              key={dept.id}
              id={`dept-${dept.id}`}
              className="dept-card"
              aria-labelledby={`dept-card-title-${dept.id}`}
            >
              <p className="dept-card__wing">
                <MapPin size={14} strokeWidth={1.9} aria-hidden="true" />
                <span>{dept.wing}</span>
              </p>

              <h3 id={`dept-card-title-${dept.id}`}>{dept.name}</h3>
              <p className="dept-card__summary">{dept.summary}</p>

              <div className="dept-card__services">
                <h4>Key treatments &amp; services</h4>
                <ul>
                  {dept.conditions.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <dl className="dept-card__schedule">
                <div className="dept-card__schedule-row">
                  <dt>
                    <Stethoscope size={13} strokeWidth={1.9} aria-hidden="true" />
                    <span>Doctors</span>
                  </dt>
                  <dd>{dept.doctorAvailability}</dd>
                </div>
                <div className="dept-card__schedule-row">
                  <dt>
                    <GraduationCap size={13} strokeWidth={1.9} aria-hidden="true" />
                    <span>Qualifications</span>
                  </dt>
                  <dd>{dept.doctorQualifications}</dd>
                </div>
                <div className="dept-card__schedule-row">
                  <dt>
                    <Clock size={13} strokeWidth={1.9} aria-hidden="true" />
                    <span>OPD ({dept.opdDays})</span>
                  </dt>
                  <dd className="num">
                    Morning: {dept.opdMorning}
                    <br />
                    Evening: {dept.opdEvening}
                  </dd>
                </div>
              </dl>

              <div className="dept-card__actions">
                <button
                  type="button"
                  className="btn btn--ice"
                  onClick={() => setModalDeptId(dept.id)}
                >
                  <Eye size={16} strokeWidth={2} aria-hidden="true" />
                  <span>View Details</span>
                </button>
                <button
                  type="button"
                  className="table-action-link"
                  onClick={() =>
                    onBookDepartment(
                      dept.id,
                      dept.availabilityNote ? '' : dept.leadDoctorId || ''
                    )
                  }
                >
                  <CalendarPlus size={15} strokeWidth={2} aria-hidden="true" />
                  <span>Book OPD</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="doctor-dialog dept-dialog"
        aria-labelledby={modalDept ? 'dept-dialog-title' : undefined}
        aria-label={modalDept ? undefined : 'Department clinical details'}
        aria-modal="true"
        onClick={handleBackdropClick}
        onCancel={(event) => {
          event.preventDefault();
          setModalDeptId(null);
        }}
      >
        {modalDept && modalImage && (
          <div className="doctor-dialog__surface">
            <div className="doctor-dialog__top">
              <p className="doctor-dialog__demo-tag">
                Clinical Department &amp; OPD Schedule (Illustrative Demo)
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                className="dialog-close"
                aria-label="Close department details"
                onClick={() => setModalDeptId(null)}
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="dept-dialog__media">
              <img
                src={modalImage.src}
                width={modalImage.width}
                height={modalImage.height}
                alt={modalDept.imageAlt}
              />
            </div>

            <div className="dept-dialog__header">
              <h2 id="dept-dialog-title">{modalDept.name}</h2>
              <p className="dept-panel__wing">
                <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>{modalDept.wing}</span>
              </p>
            </div>

            <p className="dept-dialog__summary">{modalDept.summary}</p>

            <div className="dept-panel__lists">
              <div>
                <h4>Treatments &amp; services</h4>
                <ul>
                  {modalDept.conditions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Dedicated diagnostic &amp; facility support</h4>
                <ul>
                  {modalDept.diagnostics.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <dl className="doctor-dialog__meta">
              <div>
                <dt>Available Doctors (Demo)</dt>
                <dd>{modalDept.doctorAvailability}</dd>
              </div>
              <div>
                <dt>Consultant Qualifications</dt>
                <dd>{modalDept.doctorQualifications}</dd>
              </div>
              <div>
                <dt>OPD Days &amp; Morning Timings</dt>
                <dd className="num">
                  {modalDept.opdDays} | Morning: {modalDept.opdMorning}
                </dd>
              </div>
              <div>
                <dt>Evening OPD &amp; Campus Location</dt>
                <dd className="num">
                  Evening: {modalDept.opdEvening} | {modalDept.wing}
                </dd>
              </div>
            </dl>

            <div className="doctor-dialog__actions">
              {leadDoctor && !modalDept.availabilityNote && (
                <button
                  type="button"
                  className="btn btn--quiet"
                  onClick={() => {
                    const id = leadDoctor.id;
                    setModalDeptId(null);
                    onOpenDoctor(id);
                  }}
                >
                  <Stethoscope size={17} strokeWidth={1.8} aria-hidden="true" />
                  <span>{leadDoctor.name} Profile</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                className="btn"
                onClick={() => {
                  const deptId = modalDept.id;
                  setModalDeptId(null);
                  onBookDepartment(deptId, modalBookingDoctorId);
                }}
              >
                <CalendarPlus size={17} strokeWidth={2} aria-hidden="true" />
                <span>Book OPD</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
