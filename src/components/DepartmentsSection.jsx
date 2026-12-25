import { ArrowUpRight, Building2, CalendarPlus, Phone, Stethoscope } from 'lucide-react';
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';
import { HOSPITAL_IMAGES } from '../data/hospitalImages';

export default function DepartmentsSection({
  activeDepartmentId,
  onSelectDepartment,
  onBookDepartment,
  onOpenDoctor,
}) {
  const activeDept =
    DEPARTMENTS.find((dept) => dept.id === activeDepartmentId) || DEPARTMENTS[0];
  const deptImage = HOSPITAL_IMAGES[activeDept.imageKey] || HOSPITAL_IMAGES.cardiology;
  const leadDoctor = DOCTORS.find((doc) => doc.id === activeDept.leadDoctorId);

  const handleTabKeyDown = (event, index) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = DEPARTMENTS[(index + 1) % DEPARTMENTS.length];
      onSelectDepartment(next.id);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = DEPARTMENTS[(index - 1 + DEPARTMENTS.length) % DEPARTMENTS.length];
      onSelectDepartment(prev.id);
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
          <h2 id="departments-heading">Medical departments and specialist clinics</h2>
          <p className="lead">
            Navigate between six core clinical wings to review conditions managed, diagnostic facilities, and direct outpatient scheduling.
          </p>
        </div>

        <div className="dept-explorer">
          <div className="dept-sidebar">
            <div
              className="dept-tabs"
              role="tablist"
              aria-label="Hospital medical departments"
            >
              {DEPARTMENTS.map((dept, idx) => {
                const isSelected = dept.id === activeDept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    role="tab"
                    id={`dept-tab-${dept.id}`}
                    aria-selected={isSelected}
                    aria-controls={`dept-panel-${dept.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className={`dept-tab${isSelected ? ' is-active' : ''}`}
                    onClick={() => onSelectDepartment(dept.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  >
                    <span className="dept-tab__title">{dept.name}</span>
                    <span className="dept-tab__wing">{dept.wing}</span>
                  </button>
                );
              })}
            </div>

            {leadDoctor && (
              <div className="dept-desk-note">
                <h3>Department OPD desk</h3>
                <p className="dept-desk-note__lead">
                  Lead: <strong>{leadDoctor.name}</strong>
                </p>
                <p className="dept-desk-note__hours">{leadDoctor.opdSchedule}</p>
                <a className="inline-tel num" href={HOSPITAL_INFO.phones.appointmentsHref}>
                  <Phone size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{HOSPITAL_INFO.phones.appointmentsDisplay}</span>
                </a>
              </div>
            )}
          </div>

          <article
            id={`dept-panel-${activeDept.id}`}
            role="tabpanel"
            aria-labelledby={`dept-tab-${activeDept.id}`}
            className="dept-panel"
          >
            <div className="dept-panel__media">
              <img
                src={deptImage.src}
                width={deptImage.width}
                height={deptImage.height}
                alt={activeDept.imageAlt}
                loading="lazy"
              />
            </div>

            <div className="dept-panel__body">
              <div className="dept-panel__header">
                <h3>{activeDept.name}</h3>
                <p className="dept-panel__wing">
                  <Building2 size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>{activeDept.wing}</span>
                </p>
              </div>

              <p className="dept-panel__summary">{activeDept.summary}</p>

              <div className="dept-panel__lists">
                <div>
                  <h4>Conditions managed</h4>
                  <ul>
                    {activeDept.conditions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4>Dedicated facilities</h4>
                  <ul>
                    {activeDept.diagnostics.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="dept-panel__footer">
                {leadDoctor && (
                  <button
                    type="button"
                    className="btn btn--quiet"
                    onClick={() => onOpenDoctor(leadDoctor.id)}
                  >
                    <Stethoscope size={17} strokeWidth={1.8} aria-hidden="true" />
                    <span>{leadDoctor.name}</span>
                    <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  className="btn"
                  onClick={() => onBookDepartment(activeDept.id, leadDoctor?.id || '')}
                >
                  <CalendarPlus size={17} strokeWidth={2} aria-hidden="true" />
                  <span>Book in {activeDept.name.split('&')[0].trim()}</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
