import { useMemo, useState } from 'react';
import { BadgeCheck, CalendarPlus, Clock, UserRound } from 'lucide-react';
import { DOCTORS } from '../data/hospitalData';
import { HOSPITAL_IMAGES } from '../data/hospitalImages';

export default function DoctorsSection({ onOpenDoctor, onSelectForBooking }) {
  const [filterDept, setFilterDept] = useState('all');

  const specialistDepartments = useMemo(() => {
    const seen = new Map();
    for (const doc of DOCTORS) {
      if (!seen.has(doc.departmentId)) {
        seen.set(doc.departmentId, {
          id: doc.departmentId,
          label: doc.departmentName.split('&')[0].trim(),
        });
      }
    }
    return [...seen.values()];
  }, []);

  const filteredDoctors = useMemo(() => {
    if (filterDept === 'all') return DOCTORS;
    return DOCTORS.filter((doc) => doc.departmentId === filterDept);
  }, [filterDept]);

  return (
    <section
      id="doctors"
      className="band"
      aria-labelledby="doctors-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="doctors-heading">Doctor directory and clinical leads</h2>
          <p className="lead">
            Illustrative specialist profiles created solely for website demonstration. Filter by department or open any clinician’s full schedule, focus areas, and sample registration placeholder.
          </p>
        </div>

        <div className="doctor-filters" role="group" aria-label="Filter specialists by department">
          <button
            type="button"
            className={`filter-pill${filterDept === 'all' ? ' is-active' : ''}`}
            aria-pressed={filterDept === 'all'}
            onClick={() => setFilterDept('all')}
          >
            All departments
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
                    <span>Sample Reg. No.: {doctor.sampleRegNumber}</span>
                  </p>

                  <p className="doctor-profile__opd">
                    <Clock size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>OPD: {doctor.opdSchedule}</span>
                  </p>

                  <div className="doctor-profile__actions">
                    <button
                      type="button"
                      className="btn btn--quiet"
                      onClick={() => onOpenDoctor(doctor.id)}
                    >
                      <UserRound size={16} strokeWidth={1.8} aria-hidden="true" />
                      <span>View profile</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn--ice"
                      onClick={() => onSelectForBooking(doctor.departmentId, doctor.id)}
                    >
                      <CalendarPlus size={16} strokeWidth={1.8} aria-hidden="true" />
                      <span>Book slot</span>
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
