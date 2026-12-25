import { DEPARTMENTS, HOSPITAL_INFO } from '../data/hospitalData';
import { buildWhatsAppGeneralUrl } from '../utils/booking';

export default function Footer({ onSelectDepartment }) {
  const handleDeptJump = (event, deptId) => {
    event.preventDefault();
    onSelectDepartment(deptId);
    const target = document.getElementById('departments');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a className="brand-mark brand-mark--inverse" href="#top">
              <span className="brand-mark__emblem" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <rect width="28" height="28" rx="4" fill="currentColor" />
                  <path
                    d="M14 6.5V21.5M6.5 14H21.5"
                    stroke="#0a2e32"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="brand-mark__text">
                <span className="brand-mark__name">{HOSPITAL_INFO.shortName}</span>
                <span className="brand-mark__sub">Multispeciality Hospital</span>
              </span>
            </a>

            <p className="site-footer__summary">
              Fictional multispeciality hospital demonstration website. All clinical profiles, qualifications, sample charges, telephone numbers, and campus details are illustrative placeholders created for showcase use.
            </p>
          </div>

          <div className="site-footer__cols">
            <div className="footer-col">
              <h3>Clinical departments</h3>
              <ul>
                {DEPARTMENTS.map((dept) => (
                  <li key={dept.id}>
                    <a
                      href="#departments"
                      onClick={(event) => handleDeptJump(event, dept.id)}
                    >
                      {dept.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3>Patient guide</h3>
              <ul>
                <li><a href="#appointment">Book an appointment</a></li>
                <li><a href="#doctors">Featured specialists</a></li>
                <li><a href="#treatments">Treatments &amp; capabilities</a></li>
                <li><a href="#pricing">Sample tariffs</a></li>
                <li><a href="#patient-info">Rights &amp; responsibilities</a></li>
                <li><a href="#facilities">Hospital infrastructure</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Demo contact lines</h3>
              <ul>
                <li>
                  <a href={HOSPITAL_INFO.phones.emergencyHref} className="num">
                    Emergency: {HOSPITAL_INFO.phones.emergencyDisplay}
                  </a>
                </li>
                <li>
                  <a href={HOSPITAL_INFO.phones.appointmentsHref} className="num">
                    OPD Desk: {HOSPITAL_INFO.phones.appointmentsDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppGeneralUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Inquiry Desk
                  </a>
                </li>
                <li>
                  <a href={`mailto:${HOSPITAL_INFO.email}`}>
                    {HOSPITAL_INFO.email}
                  </a>
                </li>
                <li>
                  <a href="#testimonials">Illustrative Demo Notes</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            Aarogya Multispeciality Hospital (Fictional Demonstration Brand). Not a real clinical facility or emergency medical service. In a medical emergency, contact local public emergency services.
          </p>
          <p className="site-footer__legal">
            Demo disclaimer: illustrative tariffs, profiles, and patient statements do not represent verified hospital credentials or medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
