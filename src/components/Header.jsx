import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { HOSPITAL_INFO, NAV_LINKS } from '../data/hospitalData';

export default function Header({
  activePage,
  onNavigate,
  onJumpToBooking,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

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
          aria-label="Aarogya Multispeciality Hospital home"
          onClick={(event) =>
            handleNavClick(event, { route: '/', href: '#top' })
          }
        >
          <span className="brand-mark__emblem" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="4" fill="currentColor" />
              <path
                d="M14 6.5V21.5M6.5 14H21.5"
                stroke="#fcfefe"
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

        <nav className="primary-nav" aria-label="Primary navigation">
          <ul className="primary-nav__list">
            {NAV_LINKS.map((item) => {
              const isRateActive =
                activePage === 'rate-list' && item.route === '/rate-list';
              return (
                <li key={item.label}>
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
          <a
            className="header-phone"
            href={HOSPITAL_INFO.phones.emergencyHref}
            aria-label={`Call emergency triage desk ${HOSPITAL_INFO.phones.emergencyDisplay}`}
          >
            <Phone size={16} strokeWidth={2} aria-hidden="true" />
            <span>{HOSPITAL_INFO.phones.emergencyDisplay}</span>
          </a>

          <a
            className="btn btn--ice header-cta"
            href="#appointment"
            onClick={handleBookClick}
          >
            Book appointment
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
          <nav aria-label="Mobile navigation">
            <ul className="mobile-drawer__list">
              {NAV_LINKS.map((item) => {
                const isRateActive =
                  activePage === 'rate-list' && item.route === '/rate-list';
                return (
                  <li key={item.label}>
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
              href={HOSPITAL_INFO.phones.emergencyHref}
              tabIndex={menuOpen ? undefined : -1}
            >
              <Phone size={18} strokeWidth={2} aria-hidden="true" />
              <span>Emergency {HOSPITAL_INFO.phones.emergencyDisplay}</span>
            </a>
            <a
              className="btn"
              href="#appointment"
              tabIndex={menuOpen ? undefined : -1}
              onClick={handleBookClick}
            >
              Book appointment
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
