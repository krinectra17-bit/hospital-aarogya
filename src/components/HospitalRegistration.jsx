import { FileCheck2 } from 'lucide-react';
import { HOSPITAL_REGISTRATION_DEMO } from '../data/multilingualData';

export default function HospitalRegistration() {
  return (
    <div className="registration-box" id="hospital-registration">
      <div className="registration-box__head">
        <div className="registration-box__title-group">
          <FileCheck2 size={22} strokeWidth={1.9} aria-hidden="true" />
          <div>
            <h3>{HOSPITAL_REGISTRATION_DEMO.heading}</h3>
            <p className="registration-box__summary">
              {HOSPITAL_REGISTRATION_DEMO.summary}
            </p>
          </div>
        </div>
      </div>

      <article className="demo-certificate" aria-label={HOSPITAL_REGISTRATION_DEMO.certificateTitle}>
        <div className="demo-certificate__banner">
          {HOSPITAL_REGISTRATION_DEMO.badge}
        </div>

        <h4 className="demo-certificate__title">
          {HOSPITAL_REGISTRATION_DEMO.certificateTitle}
        </h4>

        <dl className="demo-certificate__grid">
          {HOSPITAL_REGISTRATION_DEMO.fields.map((field) => (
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
