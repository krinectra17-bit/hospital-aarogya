import { TREATMENTS_AND_FACILITIES } from '../data/hospitalData';

export default function TreatmentsSection() {
  return (
    <section
      id="treatments"
      className="band band--deep"
      aria-labelledby="treatments-heading"
    >
      <div className="container">
        <div className="split-header split-header--inverse">
          <h2 id="treatments-heading">
            Specialised treatments and clinical capabilities
          </h2>
          <p className="lead">
            Integrated medical, surgical, and diagnostic pathways supported by dedicated procedural wings across the demonstration campus.
          </p>
        </div>

        <div className="treatments-grid">
          {TREATMENTS_AND_FACILITIES.map((item) => (
            <article className="treatment-item" key={item.category}>
              <h3>{item.category}</h3>
              <ul className="treatment-item__list">
                {item.procedures.map((proc) => (
                  <li key={proc}>{proc}</li>
                ))}
              </ul>
              <p className="treatment-item__infra">{item.infrastructure}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
