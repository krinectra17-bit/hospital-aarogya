import { PATIENT_RESPONSIBILITIES, PATIENT_RIGHTS, VISITOR_INFO } from '../data/hospitalData';

export default function PatientInfoSection() {
  return (
    <section
      id="patient-info"
      className="band"
      aria-labelledby="patient-info-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="patient-info-heading">
            Patient rights, responsibilities, and visiting guide
          </h2>
          <p className="lead">
            Clear clinical communication relies on mutual respect between patients, accompanying families, and hospital staff.
          </p>
        </div>

        <div className="charter-grid">
          <div className="charter-col">
            <h3>Your rights as a patient</h3>
            <ol className="charter-list">
              {PATIENT_RIGHTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>

          <div className="charter-col">
            <h3>Patient and visitor responsibilities</h3>
            <ol className="charter-list">
              {PATIENT_RESPONSIBILITIES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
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
      </div>
    </section>
  );
}
