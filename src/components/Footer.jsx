import { buildWhatsAppGeneralUrl } from '../utils/booking';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer({ onNavigate }) {
  const { language, t, data } = useLanguage();
  const { departments, hospitalInfo } = data;

  const handleDeptJump = (event, deptId) => {
    event.preventDefault();
    onNavigate({ route: '/', href: `#dept-${deptId}` });
  };

  const handleLink = (event, item) => {
    event.preventDefault();
    onNavigate(item);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a
              className="brand-mark brand-mark--inverse"
              href="#top"
              onClick={(event) => handleLink(event, { route: '/', href: '#top' })}
            >
              <span className="brand-mark__emblem" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <rect width="32" height="32" rx="6" fill="#0B3E3B" />
                  <rect x="2.5" y="2.5" width="27" height="27" rx="4" stroke="#C5A46D" strokeWidth="1" strokeOpacity="0.9" />
                  <path
                    d="M16 8.5V23.5M8.5 16H23.5"
                    stroke="#FAFAF7"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="brand-mark__text">
                <span className="brand-mark__name">{t.brand.shortName}</span>
                <span className="brand-mark__sub">{t.brand.subTitle}</span>
              </span>
            </a>

            <p className="site-footer__summary">{t.footer.summary}</p>
          </div>

          <div className="site-footer__cols">
            <div className="footer-col">
              <h3>{t.footer.colDeptsTitle}</h3>
              <ul>
                {departments.map((dept) => (
                  <li key={dept.id}>
                    <a
                      href={`#dept-${dept.id}`}
                      onClick={(event) => handleDeptJump(event, dept.id)}
                    >
                      {dept.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3>{t.footer.colGuideTitle}</h3>
              <ul>
                <li>
                  <a
                    href="/rate-list"
                    onClick={(event) => handleLink(event, { route: '/rate-list', href: '#rate-list' })}
                  >
                    {t.footer.linkRateList}
                  </a>
                </li>
                <li>
                  <a
                    href="#departments"
                    onClick={(event) => handleLink(event, { route: '/', href: '#departments' })}
                  >
                    {t.footer.linkDeptOpd}
                  </a>
                </li>
                <li>
                  <a
                    href="#appointment"
                    onClick={(event) => handleLink(event, { route: '/', href: '#appointment' })}
                  >
                    {t.footer.linkBook}
                  </a>
                </li>
                <li>
                  <a
                    href="#doctors"
                    onClick={(event) => handleLink(event, { route: '/', href: '#doctors' })}
                  >
                    {t.footer.linkDoctors}
                  </a>
                </li>
                <li>
                  <a
                    href="#hospital-registration"
                    onClick={(event) => handleLink(event, { route: '/', href: '#hospital-registration' })}
                  >
                    {t.footer.linkRegistration}
                  </a>
                </li>
                <li>
                  <a
                    href="#transparent-billing"
                    onClick={(event) => handleLink(event, { route: '/', href: '#transparent-billing' })}
                  >
                    {t.footer.linkBilling}
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>{t.footer.colContactTitle}</h3>
              <ul>
                <li>
                  <a href={hospitalInfo.phones.emergencyHref} className="num">
                    {t.footer.emergencyLinePrefix} {hospitalInfo.phones.emergencyDisplay}
                  </a>
                </li>
                <li>
                  <a href={hospitalInfo.phones.appointmentsHref} className="num">
                    {t.footer.opdDeskPrefix} {hospitalInfo.phones.appointmentsDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppGeneralUrl('', language)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.footer.whatsappDesk}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${hospitalInfo.email}`}>
                    {hospitalInfo.email}
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonials"
                    onClick={(event) => handleLink(event, { route: '/', href: '#testimonials' })}
                  >
                    {t.footer.demoNotesLink}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>{t.footer.bottomNotice}</p>
          <p className="site-footer__legal">{t.footer.legalDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
