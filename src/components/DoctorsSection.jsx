import { useMemo, useState } from 'react';
import { BadgeCheck, CalendarPlus, Clock, UserRound } from 'lucide-react';
import { HOSPITAL_IMAGES } from '../data/hospitalImages';
import { useLanguage } from '../i18n/LanguageContext';

export default function DoctorsSection({ onOpenDoctor, onSelectForBooking }) {
  const [filterDept, setFilterDept] = useState('all');
  const { t, data } = useLanguage();
  const doctors = data.doctors;

  const specialistDepartments = useMemo(() => {
    const seen = new Map();
    for (const doc of doctors) {
      if (!seen.has(doc.departmentId)) {
        seen.set(doc.departmentId, {
          id: doc.departmentId,
          label: doc.departmentName.split('&')[0].trim(),
        });
      }
    }
    return [...seen.values()];
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    if (filterDept === 'all') return doctors;
    return doctors.filter((doc) => doc.departmentId === filterDept);
  }, [doctors, filterDept]);

  return (
    <section
      id="doctors"
      className="band"
      aria-labelledby="doctors-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="doctors-heading">{t.doctors.title}</h2>
          <p className="lead">{t.doctors.lead}</p>
        </div>

        <div className="doctor-filters" role="group" aria-label={t.doctors.filterGroupAria}>
          <button
            type="button"
            className={`filter-pill${filterDept === 'all' ? ' is-active' : ''}`}
            aria-pressed={filterDept === 'all'}
            onClick={() => setFilterDept('all')}
          >
            {t.doctors.allDepartmentsFilter}
          </button>
          {specialistDepartments.map((dept) => (
            <button
              key={dept.id}
              type="button"
              className={`filter-pill${filterDept === dept.id ? ' is-active' : ''}`}
              aria-pressed={filterDept === dept.id}
              onClick={() => setFilterDept(dept.id)}
            >
              {dept.label}
            </button>
          ))}
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map((doctor) => {
            const portrait = HOSPITAL_IMAGES[doctor.imageKey];
            return (
              <article className="doctor-profile" key={doctor.id}>
                <div className="doctor-profile__top">
                  <div className="doctor-profile__media">
                    <img
                      src={portrait.src}
                      width={portrait.width}
                      height={portrait.height}
                      alt={doctor.imageAlt}
                      decoding="async"
                    />
                  </div>

                  <div className="doctor-profile__header">
                    <p className="doctor-profile__dept">{doctor.departmentName}</p>
                    <h3>{doctor.name}</h3>
                    <p className="doctor-profile__qual">{doctor.qualification}</p>
                    <p className="doctor-profile__role">{doctor.role}</p>
                  </div>
                </div>

                <div className="doctor-profile__body">
                  <p className="doctor-profile__reg">
                    <BadgeCheck size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>
                      {t.doctors.regNoPrefix} {doctor.sampleRegNumber}
                    </span>
                  </p>

                  <p className="doctor-profile__opd">
                    <Clock size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>
                      {t.doctors.opdPrefix} {doctor.opdSchedule} · {doctor.experience}
                    </span>
                  </p>

                  <div className="doctor-profile__actions">
                    <button
                      type="button"
                      className="btn btn--quiet"
                      onClick={() => onOpenDoctor(doctor.id)}
                    >
                      <UserRound size={16} strokeWidth={1.8} aria-hidden="true" />
                      <span>{t.doctors.viewProfile}</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn--ice"
                      onClick={() => onSelectForBooking(doctor.departmentId, doctor.id)}
                    >
                      <CalendarPlus size={16} strokeWidth={1.8} aria-hidden="true" />
                      <span>{t.doctors.bookSlot}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
