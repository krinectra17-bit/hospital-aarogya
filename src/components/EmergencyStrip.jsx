import { useState } from 'react';
import { ChevronDown, ChevronUp, PhoneCall, ShieldAlert } from 'lucide-react';
import { EMERGENCY_INFO, HOSPITAL_INFO } from '../data/hospitalData';

export default function EmergencyStrip() {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <div className="emergency-bar" role="region" aria-label="24 by 7 emergency desk">
      <div className="container emergency-bar__inner">
        <div className="emergency-bar__info">
          <ShieldAlert size={18} strokeWidth={2} aria-hidden="true" />
          <p className="emergency-bar__text">
            <strong>{EMERGENCY_INFO.stripTitle}:</strong> {EMERGENCY_INFO.stripSummary}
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
            <span>Emergency info</span>
            {detailsOpen ? (
              <ChevronUp size={16} strokeWidth={2} aria-hidden="true" />
            ) : (
              <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          <a
            href={HOSPITAL_INFO.phones.emergencyHref}
            className="emergency-call-btn"
            aria-label={`Emergency call ${HOSPITAL_INFO.phones.emergencyDisplay}`}
          >
            <PhoneCall size={15} strokeWidth={2.2} aria-hidden="true" />
            <span className="num">Emergency Call: {HOSPITAL_INFO.phones.emergencyDisplay}</span>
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
            {EMERGENCY_INFO.protocols.map((item) => (
              <div className="emergency-drawer__item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="emergency-drawer__disclaimer">
            {EMERGENCY_INFO.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
