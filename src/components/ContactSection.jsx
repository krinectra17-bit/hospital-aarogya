import { Clock, Mail, MapPin, MessageCircle, Phone, PhoneCall } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { buildWhatsAppGeneralUrl } from '../utils/booking';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="band"
      aria-labelledby="contact-heading"
    >
      <div className="container contact-grid">
        <div className="contact-main">
          <h2 id="contact-heading">
            Campus address, emergency desk, and direct contact
          </h2>
          <p className="lead">
            Reach our demo outpatient coordinator by phone or WhatsApp, or use the direct 24-hour emergency desk link below.
          </p>

          <dl className="contact-list">
            <div className="contact-list__row">
              <dt>
                <MapPin size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>Fictional campus address</span>
              </dt>
              <dd>
                <strong>{HOSPITAL_INFO.name}</strong>
                <br />
                {HOSPITAL_INFO.address.line1}
                <br />
                {HOSPITAL_INFO.address.line2}
              </dd>
            </div>

            <div className="contact-list__row">
              <dt>
                <PhoneCall size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>24/7 Emergency &amp; Trauma (Demo)</span>
              </dt>
              <dd>
                <a className="contact-tel num" href={HOSPITAL_INFO.phones.emergencyHref}>
                  {HOSPITAL_INFO.phones.emergencyDisplay}
                </a>
              </dd>
            </div>

            <div className="contact-list__row">
              <dt>
                <Phone size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>OPD Appointments Desk (Demo)</span>
              </dt>
              <dd>
                <a className="contact-tel num" href={HOSPITAL_INFO.phones.appointmentsHref}>
                  {HOSPITAL_INFO.phones.appointmentsDisplay}
                </a>
              </dd>
            </div>

            <div className="contact-list__row">
              <dt>
                <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>Demonstration email</span>
              </dt>
              <dd>
                <a href={`mailto:${HOSPITAL_INFO.email}`}>{HOSPITAL_INFO.email}</a>
              </dd>
            </div>

            <div className="contact-list__row">
              <dt>
                <Clock size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>Clinic timings</span>
              </dt>
              <dd>{HOSPITAL_INFO.address.hours}</dd>
            </div>
          </dl>

          <div className="contact-actions">
            <a className="btn" href={HOSPITAL_INFO.phones.appointmentsHref}>
              <Phone size={18} strokeWidth={2} aria-hidden="true" />
              <span>Call appointment desk</span>
            </a>
            <a
              className="btn btn--whatsapp"
              href={buildWhatsAppGeneralUrl('outpatient consultation timings')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
              <span>WhatsApp desk ({HOSPITAL_INFO.phones.whatsappDisplay})</span>
            </a>
          </div>
        </div>

        <aside className="contact-access" aria-label="Illustrative campus arrival guide">
          <h3>Campus arrival and triage guidance</h3>
          <p className="contact-access__intro">
            Illustrative campus wayfinding layout showing how outpatient, diagnostic, and ambulance access zones separate for smoother traffic flow.
          </p>

          <dl className="access-zones">
            <div>
              <dt>Gate A: Emergency &amp; Ambulance Bay</dt>
              <dd>Ground-level step-free triage entry connected directly to resuscitation bays and trauma CT.</dd>
            </div>
            <div>
              <dt>Gate B: Main Atrium &amp; Specialist OPD</dt>
              <dd>Central registration desk, Cardiology, Neurology, Paediatrics, and Daycare Oncology lifts.</dd>
            </div>
            <div>
              <dt>Basement Level 1: Diagnostics &amp; Pharmacy</dt>
              <dd>3T MRI suite, sample collection lounge, and 24-hour outpatient dispensary.</dd>
            </div>
            <div>
              <dt>Accessible Drop-Off &amp; Parking</dt>
              <dd>Wheelchair assistance desks stationed at both main gates with dedicated valet bays.</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
