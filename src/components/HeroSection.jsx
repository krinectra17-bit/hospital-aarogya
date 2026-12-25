import { CalendarCheck, PhoneCall } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { HOSPITAL_IMAGES } from '../data/hospitalImages';

export default function HeroSection({ onJumpToBooking }) {
  const heroImage = HOSPITAL_IMAGES.hero;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 id="hero-title">Specialist care built around your recovery.</h1>
          <p className="lead hero__lead">
            Fourteen clinical departments, transparent tariffs, and specialist consultations in one campus.
          </p>

          <div className="hero__actions">
            <a
              href="#appointment"
              className="btn"
              onClick={(event) => {
                event.preventDefault();
                onJumpToBooking();
              }}
            >
              <CalendarCheck size={18} strokeWidth={2} aria-hidden="true" />
              <span>Book an appointment</span>
            </a>
            <a href="#departments" className="btn btn--quiet">
              Explore departments
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <PhoneCall size={18} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <span className="hero__meta-label">24/7 Emergency &amp; Appointment Desk (Demo)</span>
                <a className="hero__meta-link num" href={HOSPITAL_INFO.phones.appointmentsHref}>
                  {HOSPITAL_INFO.phones.appointmentsDisplay}
                </a>
              </div>
            </div>
            <p className="hero__demo-note">
              {HOSPITAL_INFO.demoBanner}
            </p>
          </div>
        </div>

        <figure className="hero__media">
          <img
            src={heroImage.src}
            width={heroImage.width}
            height={heroImage.height}
            alt="Sunlit main atrium and specialist reception hall at Aarogya Multispeciality Hospital"
            fetchPriority="high"
            decoding="sync"
          />
          <figcaption className="hero__caption">
            Main Atrium &amp; Specialist Outpatient Reception (Illustrative campus visual)
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
