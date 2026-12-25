import { Globe } from 'lucide-react';
import { PATIENT_RIGHTS_CHARTER } from '../data/multilingualData';
import { useLanguage } from '../i18n/LanguageContext';
import HospitalRegistration from './HospitalRegistration';
import TransparentBilling from './TransparentBilling';

export default function PatientInfoSection({ onOpenRateList }) {
  const { language, t, data } = useLanguage();
  const charter = PATIENT_RIGHTS_CHARTER[language] || PATIENT_RIGHTS_CHARTER.en;

  return (
    <section
      id="patient-info"
      className="band"
      aria-labelledby="patient-info-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="patient-info-heading">{t.patientInfo.title}</h2>
          <p className="lead">{t.patientInfo.lead}</p>
        </div>

        <div className="charter-block" lang={language}>
          <div className="charter-block__top">
            <div>
              <h3>{charter.heading}</h3>
              <p className="charter-block__sub">{charter.subheading}</p>
            </div>

            <div className="lang-sync-note" role="status">
              <Globe size={14} strokeWidth={2} aria-hidden="true" />
              <span>{t.patientInfo.activeLangNote}</span>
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
          <h3>{t.patientInfo.visitorHeading}</h3>
          <dl className="visitor-dl">
            {data.visitorInfo.map((entry) => (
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
