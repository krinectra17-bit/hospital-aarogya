import { useMemo, useState } from 'react';
import { CalendarPlus, Clock } from 'lucide-react';
import { OPD_SCHEDULES } from '../data/hospitalData';

const SCHEDULE_FILTERS = [
  { id: 'all', label: 'All 8 departments' },
  { id: 'weekday', label: 'Mon to Sat general' },
  { id: 'saturday', label: 'Extended afternoon & Sat' },
  { id: 'emergency', label: '24×7 Emergency' },
];

export default function OpdTimingsSection({ onBookDepartment }) {
  const [filter, setFilter] = useState('all');

  const rows = useMemo(() => {
    if (filter === 'all') return OPD_SCHEDULES;
    return OPD_SCHEDULES.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section
      id="opd-timings"
      className="band"
      aria-labelledby="opd-timings-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="opd-timings-heading">
            Department-wise OPD timings and doctor availability
          </h2>
          <p className="lead">
            Illustrative outpatient clinic schedules across all eight clinical departments, updated for patient planning and referral scheduling.
          </p>
        </div>

        <div className="opd-controls">
          <div className="doctor-filters" role="group" aria-label="Filter OPD schedules">
            {SCHEDULE_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-pill${filter === item.id ? ' is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="opd-note">
            <Clock size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>Morning &amp; afternoon clinic slots are illustrative demonstration schedules.</span>
          </p>
        </div>

        <div className="tariff-wrap">
          <table className="tariff-table">
            <thead>
              <tr>
                <th scope="col">Department</th>
                <th scope="col">Clinic days</th>
                <th scope="col">Morning &amp; evening OPD</th>
                <th scope="col">Campus wing</th>
                <th scope="col">Doctor availability</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.departmentId}>
                  <td data-label="Department">
                    <strong>{row.department}</strong>
                  </td>
                  <td data-label="Clinic days" className="num">
                    {row.days}
                  </td>
                  <td data-label="OPD timings" className="num">
                    <div className="opd-table__times">
                      <div>{row.morning}</div>
                      <div className="opd-table__sub">{row.evening}</div>
                    </div>
                  </td>
                  <td data-label="Campus wing">{row.wing}</td>
                  <td data-label="Doctor availability">{row.availability}</td>
                  <td data-label="Action">
                    <button
                      type="button"
                      className="table-action-link"
                      onClick={() => onBookDepartment(row.departmentId)}
                    >
                      <CalendarPlus size={15} strokeWidth={2} aria-hidden="true" />
                      <span>Book OPD</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
