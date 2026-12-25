import { CalendarCheck, PhoneCall } from 'lucide-react';
import { HOSPITAL_IMAGES } from '../data/hospitalImages';
import { useLanguage } from '../i18n/LanguageContext';

export default function HeroSection({ onJumpToBooking }) {
  const heroImage = HOSPITAL_IMAGES.hero;
  const { t, data } = useLanguage();
  const hospitalInfo = data.hospitalInfo;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 id="hero-title">{t.hero.title}</h1>
          <p className="lead hero__lead">{t.hero.lead}</p>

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
              <span>{t.hero.bookCta}</span>
            </a>
            <a href="#departments" className="btn btn--quiet">
              {t.hero.exploreCta}
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <PhoneCall size={18} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <span className="hero__meta-label">{t.hero.deskLabel}</span>
                <a className="hero__meta-link num" href={hospitalInfo.phones.appointmentsHref}>
                  {hospitalInfo.phones.appointmentsDisplay}
                </a>
              </div>
            </div>
            <p className="hero__demo-note">{hospitalInfo.demoBanner}</p>
          </div>
        </div>

        <figure className="hero__media">
          <img
            src={heroImage.src}
            width={heroImage.width}
            height={heroImage.height}
            alt={t.hero.imgAlt}
            fetchPriority="high"
            decoding="sync"
          />
          <figcaption className="hero__caption">{t.hero.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
