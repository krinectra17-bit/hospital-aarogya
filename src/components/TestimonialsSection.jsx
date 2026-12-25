import { FileText } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function TestimonialsSection() {
  const { t, data } = useLanguage();

  return (
    <section
      id="testimonials"
      className="band band--grey"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="testimonials-heading">{t.testimonials.title}</h2>
          <p className="lead">{t.testimonials.lead}</p>
        </div>

        <div className="demo-disclosure-bar" role="note">
          <FileText size={18} strokeWidth={2} aria-hidden="true" />
          <p>{t.testimonials.disclosure}</p>
        </div>

        <div className="quotes-grid">
          {data.testimonials.map((entry) => (
            <figure className="quote-item" key={entry.id}>
              <blockquote>
                <p>{entry.quote}</p>
              </blockquote>
              <figcaption className="quote-item__attr">
                <span className="quote-item__name">{entry.patientLabel}</span>
                <span className="quote-item__dept">{entry.department}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
