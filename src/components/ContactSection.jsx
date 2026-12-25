import { Clock, Mail, MapPin, MessageCircle, Phone, PhoneCall } from 'lucide-react';
import { buildWhatsAppGeneralUrl } from '../utils/booking';
import { useLanguage } from '../i18n/LanguageContext';

export default function ContactSection() {
  const { language, t, data } = useLanguage();
  const hospitalInfo = data.hospitalInfo;

  return (
    <section
      id="contact"
      className="band"
      aria-labelledby="contact-heading"
    >
      <div className="container contact-grid">
        <div className="contact-main">
          <h2 id="contact-heading">{t.contact.title}</h2>
          <p className="lead">{t.contact.lead}</p>

          <dl className="contact-list">
            <div className="contact-list__row">
              <dt>
                <MapPin size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>{t.contact.addressLabel}</span>
              </dt>
              <dd>
                <strong>{hospitalInfo.name}</strong>
                <br />
                {hospitalInfo.address.line1}
                <br />
                {hospitalInfo.address.line2}
              </dd>
            </div>

            <div className="contact-list__row">
              <dt>
                <PhoneCall size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>{t.contact.emergencyLabel}</span>
              </dt>
              <dd>
                <a className="contact-tel num" href={hospitalInfo.phones.emergencyHref}>
                  {hospitalInfo.phones.emergencyDisplay}
                </a>
              </dd>
            </div>

            <div className="contact-list__row">
              <dt>
                <Phone size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>{t.contact.appointmentsLabel}</span>
              </dt>
              <dd>
                <a className="contact-tel num" href={hospitalInfo.phones.appointmentsHref}>
                  {hospitalInfo.phones.appointmentsDisplay}
                </a>
              </dd>
            </div>

            <div className="contact-list__row">
              <dt>
                <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>{t.contact.emailLabel}</span>
              </dt>
              <dd>
                <a href={`mailto:${hospitalInfo.email}`}>{hospitalInfo.email}</a>
              </dd>
            </div>

            <div className="contact-list__row">
              <dt>
                <Clock size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>{t.contact.hoursLabel}</span>
              </dt>
              <dd>{hospitalInfo.address.hours}</dd>
            </div>
          </dl>

          <div className="contact-actions">
            <a className="btn" href={hospitalInfo.phones.appointmentsHref}>
              <Phone size={18} strokeWidth={2} aria-hidden="true" />
              <span>{t.contact.callDeskBtn}</span>
            </a>
            <a
              className="btn btn--whatsapp"
              href={buildWhatsAppGeneralUrl(t.contact.whatsappTopic, language)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
              <span>
                {t.contact.whatsappDeskBtn} ({hospitalInfo.phones.whatsappDisplay})
              </span>
            </a>
          </div>
        </div>

        <aside className="contact-access" aria-label={t.contact.arrivalAria}>
          <h3>{t.contact.arrivalTitle}</h3>
          <p className="contact-access__intro">{t.contact.arrivalIntro}</p>

          <dl className="access-zones">
            {t.contact.gates.map((gate) => (
              <div key={gate.title}>
                <dt>{gate.title}</dt>
                <dd>{gate.detail}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
