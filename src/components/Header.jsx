import { Fragment, useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Header({
  activePage,
  onNavigate,
  onJumpToBooking,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const { language, setLanguage, languages, t, data } = useLanguage();
  const phones = data.hospitalInfo.phones;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 78rem)');
    const handleViewportChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', handleViewportChange);
    return () => mq.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('nav-locked', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    if (!menuOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.documentElement.classList.remove('nav-locked');
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (event, item) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(item);
  };

  const handleBookClick = (event) => {
    event.preventDefault();
    setMenuOpen(false);
    onJumpToBooking();
  };

  return (
    <header className="site-header" id="top">
      <div className="container site-header__inner">
        <a
          className="brand-mark"
          href="#top"
          aria-label={t.brand.homeAriaLabel}
          onClick={(event) =>
            handleNavClick(event, { route: '/', href: '#top' })
          }
        >
          <span className="brand-mark__emblem" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="6" fill="currentColor" />
              <rect x="2.5" y="2.5" width="27" height="27" rx="4" stroke="#C5A46D" strokeWidth="1" strokeOpacity="0.85" />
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

        <nav className="primary-nav" aria-label={t.header.primaryNavAria}>
          <ul className="primary-nav__list">
            {t.nav.map((item) => {
              const isRateActive =
                activePage === 'rate-list' && item.route === '/rate-list';
              return (
                <li key={item.id}>
                  <a
                    className={`primary-nav__link${isRateActive ? ' is-current' : ''}`}
                    href={item.route === '/rate-list' ? '/rate-list' : item.href}
                    aria-current={isRateActive ? 'page' : undefined}
                    onClick={(event) => handleNavClick(event, item)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <div
            className="global-lang-switcher"
            role="group"
            aria-label={t.langSwitcher.groupLabel}
          >
            {languages.map((lang, idx) => {
              const isActive = language === lang.id;
              return (
                <Fragment key={lang.id}>
                  {idx > 0 && (
                    <span className="global-lang-sep" aria-hidden="true">
                      |
                    </span>
                  )}
                  <button
                    type="button"
                    data-lang={lang.id}
                    aria-label={lang.label}
                    aria-pressed={isActive}
                    className={`global-lang-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => setLanguage(lang.id)}
                  >
                    {lang.shortLabel}
                  </button>
                </Fragment>
              );
            })}
          </div>

          <a
            className="header-phone"
            href={phones.emergencyHref}
            aria-label={`${t.header.callEmergencyPrefix} ${phones.emergencyDisplay}`}
          >
            <Phone size={16} strokeWidth={2} aria-hidden="true" />
            <span>{phones.emergencyDisplay}</span>
          </a>

          <a
            className="btn btn--ice header-cta"
            href="#appointment"
            onClick={handleBookClick}
          >
            {t.header.bookAppointment}
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X size={22} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={22} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="container mobile-drawer__inner">
          <nav aria-label={t.header.mobileNavAria}>
            <ul className="mobile-drawer__list">
              {t.nav.map((item) => {
                const isRateActive =
                  activePage === 'rate-list' && item.route === '/rate-list';
                return (
                  <li key={item.id}>
                    <a
                      className={`mobile-drawer__link${isRateActive ? ' is-current' : ''}`}
                      href={item.route === '/rate-list' ? '/rate-list' : item.href}
                      aria-current={isRateActive ? 'page' : undefined}
                      tabIndex={menuOpen ? undefined : -1}
                      onClick={(event) => handleNavClick(event, item)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-drawer__footer">
            <a
              className="btn btn--quiet"
              href={phones.emergencyHref}
              tabIndex={menuOpen ? undefined : -1}
            >
              <Phone size={18} strokeWidth={2} aria-hidden="true" />
              <span>
                {t.header.emergencyShort} {phones.emergencyDisplay}
              </span>
            </a>
            <a
              className="btn"
              href="#appointment"
              tabIndex={menuOpen ? undefined : -1}
              onClick={handleBookClick}
            >
              {t.header.bookAppointment}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
