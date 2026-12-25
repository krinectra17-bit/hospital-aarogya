import { useLanguage } from '../i18n/LanguageContext';

export default function HospitalOverview() {
  const { t, data } = useLanguage();

  return (
    <section
      id="about"
      className="band"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="about-heading">{t.overview.title}</h2>
          <p className="lead">{t.overview.lead}</p>
        </div>

        <div className="stats-strip" aria-label={t.overview.statsAria}>
          {data.overviewStats.map((stat, idx) => (
            <div className="stats-strip__item" key={idx}>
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
