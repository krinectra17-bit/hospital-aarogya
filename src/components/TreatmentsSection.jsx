import { useLanguage } from '../i18n/LanguageContext';

export default function TreatmentsSection() {
  const { t, data } = useLanguage();

  return (
    <section
      id="treatments"
      className="band band--deep"
      aria-labelledby="treatments-heading"
    >
      <div className="container">
        <div className="split-header split-header--inverse">
          <h2 id="treatments-heading">{t.treatments.title}</h2>
          <p className="lead">{t.treatments.lead}</p>
        </div>

        <div className="treatments-grid">
          {data.treatments.map((item) => (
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
