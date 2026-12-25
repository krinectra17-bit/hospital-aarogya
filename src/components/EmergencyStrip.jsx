import { useState } from 'react';
import { ChevronDown, ChevronUp, PhoneCall, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function EmergencyStrip() {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { t, data } = useLanguage();
  const { emergencyInfo, hospitalInfo } = data;

  return (
    <div className="emergency-bar" role="region" aria-label={t.emergency.regionAria}>
      <div className="container emergency-bar__inner">
        <div className="emergency-bar__info">
          <ShieldAlert size={17} strokeWidth={2} aria-hidden="true" />
          <p className="emergency-bar__text">
            <strong>{emergencyInfo.stripTitle}</strong>
            <span className="emergency-bar__summary">: {emergencyInfo.stripSummary}</span>
          </p>
        </div>

        <div className="emergency-bar__actions">
          <button
            type="button"
            className="emergency-bar__toggle"
            aria-expanded={detailsOpen}
            aria-controls="emergency-triage-panel"
            onClick={() => setDetailsOpen((prev) => !prev)}
          >
            <span>{t.emergency.infoToggle}</span>
            {detailsOpen ? (
              <ChevronUp size={15} strokeWidth={2} aria-hidden="true" />
            ) : (
              <ChevronDown size={15} strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          <a
            href={hospitalInfo.phones.emergencyHref}
            className="emergency-call-btn"
            aria-label={`${t.emergency.callAriaPrefix} ${hospitalInfo.phones.emergencyDisplay}`}
          >
            <PhoneCall size={14} strokeWidth={2.2} aria-hidden="true" />
            <span className="num">
              <span className="emergency-call-btn__prefix">{t.emergency.callPrefix}</span>
              {hospitalInfo.phones.emergencyDisplay}
            </span>
          </a>
        </div>
      </div>

      <div
        id="emergency-triage-panel"
        className="emergency-drawer"
        hidden={!detailsOpen}
      >
        <div className="container emergency-drawer__inner">
          <div className="emergency-drawer__grid">
            {emergencyInfo.protocols.map((item) => (
              <div className="emergency-drawer__item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="emergency-drawer__disclaimer">
            {emergencyInfo.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
