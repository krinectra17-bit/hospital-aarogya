import { OVERVIEW_STATS } from '../data/hospitalData';

export default function HospitalOverview() {
  return (
    <section
      id="about"
      className="band"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="about-heading">
            Coordinated clinical care built on transparent standards
          </h2>
          <p className="lead">
            Aarogya Multispeciality Hospital is a fictional demonstration hospital showcasing how multidisciplinary outpatient consultations, inpatient critical care, and clear sample tariffs fit within one structured patient portal.
          </p>
        </div>

        <div className="stats-strip" aria-label="Illustrative hospital capacity figures">
          {OVERVIEW_STATS.map((stat) => (
            <div className="stats-strip__item" key={stat.unit}>
              <div className="stats-strip__figure">
                <span className="stats-strip__num num">{stat.value}</span>
                <span className="stats-strip__unit">{stat.unit}</span>
              </div>
              <p className="stats-strip__label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
