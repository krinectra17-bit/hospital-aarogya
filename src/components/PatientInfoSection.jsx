import { useState } from 'react';
import { VISITOR_INFO } from '../data/hospitalData';
import { LANGUAGES, PATIENT_RIGHTS_CHARTER } from '../data/multilingualData';
import HospitalRegistration from './HospitalRegistration';
import TransparentBilling from './TransparentBilling';

export default function PatientInfoSection({ onOpenRateList }) {
  const [charterLang, setCharterLang] = useState('en');
  const charter = PATIENT_RIGHTS_CHARTER[charterLang] || PATIENT_RIGHTS_CHARTER.en;

  return (
    <section
      id="patient-info"
      className="band"
      aria-labelledby="patient-info-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="patient-info-heading">
            Patient information, rights charter, and transparent billing
          </h2>
          <p className="lead">
            Explore our trilingual Patient Rights Charter, illustrative hospital registration placeholder, itemised billing guidance, and visiting hours.
          </p>
        </div>

        <div className="charter-block" lang={charterLang}>
          <div className="charter-block__top">
            <div>
              <h3>{charter.heading}</h3>
              <p className="charter-block__sub">{charter.subheading}</p>
            </div>

            <div
              className="lang-tabs"
              role="tablist"
              aria-label="Patient rights charter language"
            >
              {LANGUAGES.map((lang) => {
                const isActive = charterLang === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    role="tab"
                    id={`charter-lang-${lang.id}`}
                    aria-selected={isActive}
                    className={`lang-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setCharterLang(lang.id)}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="charter-grid">
            <div className="charter-col">
              <h4>{charter.rightsHeading}</h4>
              <ol className="charter-list">
                {charter.rights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>

            <div className="charter-col">
              <h4>{charter.responsibilitiesHeading}</h4>
              <ol className="charter-list">
                {charter.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="visitor-guide">
          <h3>Visiting hours and admission essentials</h3>
          <dl className="visitor-dl">
            {VISITOR_INFO.map((entry) => (
              <div className="visitor-dl__row" key={entry.term}>
                <dt>{entry.term}</dt>
                <dd>{entry.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <HospitalRegistration />

        <TransparentBilling onOpenRateList={onOpenRateList} />
      </div>
    </section>
  );
}
