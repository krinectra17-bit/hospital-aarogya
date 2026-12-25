import { useEffect, useRef } from 'react';
import { CalendarPlus, Clock, Globe, MessageCircle, X } from 'lucide-react';
import { HOSPITAL_IMAGES } from '../data/hospitalImages';
import { buildWhatsAppGeneralUrl } from '../utils/booking';
import { useLanguage } from '../i18n/LanguageContext';

export default function DoctorModal({ doctorId, onClose, onBookDoctor }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const { language, t, data } = useLanguage();

  const doctor = data.doctors.find((doc) => doc.id === doctorId) || null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (doctor && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!doctor && dialog.open) {
      dialog.close();
    }
  }, [doctor]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  if (!doctor) {
    return (
      <dialog
        ref={dialogRef}
        className="doctor-dialog"
        aria-modal="true"
        onCancel={(e) => {
          e.preventDefault();
          onClose();
        }}
      />
    );
  }

  const portrait = HOSPITAL_IMAGES[doctor.imageKey];

  return (
    <dialog
      ref={dialogRef}
      className="doctor-dialog"
      aria-labelledby="doctor-dialog-name"
      aria-modal="true"
      onClick={handleBackdropClick}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="doctor-dialog__surface">
        <div className="doctor-dialog__top">
          <p className="doctor-dialog__demo-tag">{t.doctors.modalDemoTag}</p>
          <button
            ref={closeButtonRef}
            type="button"
            className="dialog-close"
            aria-label={t.doctors.closeModalAria}
            onClick={onClose}
          >
            <X size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="doctor-dialog__grid">
          <div className="doctor-dialog__media">
            <img
              src={portrait.src}
              width={portrait.width}
              height={portrait.height}
              alt={doctor.imageAlt}
            />
          </div>

          <div className="doctor-dialog__details">
            <p className="doctor-dialog__dept">{doctor.departmentName}</p>
            <h2 id="doctor-dialog-name">{doctor.name}</h2>
            <p className="doctor-dialog__qual">{doctor.qualification}</p>
            <p className="doctor-dialog__role">{doctor.role}</p>

            <p className="doctor-dialog__bio">{doctor.bio}</p>

            <div className="doctor-dialog__focus">
              <h3>{t.doctors.modalFocusHeading}</h3>
              <ul>
                {doctor.focusAreas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <dl className="doctor-dialog__meta">
              <div>
                <dt>
                  <Clock size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{t.doctors.modalOpdHours}</span>
                </dt>
                <dd>{doctor.opdSchedule}</dd>
              </div>
              <div>
                <dt>
                  <Globe size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{t.doctors.modalLanguages}</span>
                </dt>
                <dd>{doctor.languages}</dd>
              </div>
              <div>
                <dt>{t.doctors.modalExperience}</dt>
                <dd>{doctor.experience}</dd>
              </div>
              <div>
                <dt>{t.doctors.modalTariff}</dt>
                <dd className="num">
                  {doctor.sampleFee} {t.doctors.modalTariffNote}
                </dd>
              </div>
              <div>
                <dt>{t.doctors.modalRegNumber}</dt>
                <dd>{doctor.sampleRegNumber}</dd>
              </div>
            </dl>

            <div className="doctor-dialog__actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  onClose();
                  onBookDoctor(doctor.departmentId, doctor.id);
                }}
              >
                <CalendarPlus size={18} strokeWidth={2} aria-hidden="true" />
                <span>{t.doctors.modalSelectForAppt}</span>
              </button>

              <a
                href={buildWhatsAppGeneralUrl(
                  `${t.doctors.whatsappTopicPrefix} ${doctor.name}`,
                  language
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                <span>{t.doctors.modalWhatsappInquire}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
