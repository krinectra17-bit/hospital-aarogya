import { FileCheck2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function HospitalRegistration() {
  const { data } = useLanguage();
  const reg = data.registrationDemo;

  return (
    <div className="registration-box" id="hospital-registration">
      <div className="registration-box__head">
        <div className="registration-box__title-group">
          <FileCheck2 size={22} strokeWidth={1.9} aria-hidden="true" />
          <div>
            <h3>{reg.heading}</h3>
            <p className="registration-box__summary">{reg.summary}</p>
          </div>
        </div>
      </div>

      <article className="demo-certificate" aria-label={reg.certificateTitle}>
        <div className="demo-certificate__banner">{reg.badge}</div>

        <h4 className="demo-certificate__title">{reg.certificateTitle}</h4>

        <dl className="demo-certificate__grid">
          {reg.fields.map((field) => (
            <div className="demo-certificate__cell" key={field.label}>
              <dt>{field.label}</dt>
              <dd>{field.value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </div>
  );
}
