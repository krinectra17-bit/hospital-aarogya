import { FileText } from 'lucide-react';
import { DEMO_TESTIMONIALS } from '../data/hospitalData';

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="band band--grey"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="testimonials-heading">
            Illustrative patient experience notes
          </h2>
          <p className="lead">
            Sample feedback entries created exclusively for interface layout demonstration. These do not represent real clinical outcomes or verified patient reviews.
          </p>
        </div>

        <div className="demo-disclosure-bar" role="note">
          <FileText size={18} strokeWidth={2} aria-hidden="true" />
          <p>
            Illustrative demo content: Aarogya Multispeciality Hospital is a fictional demo brand, and all quotes below are placeholder examples.
          </p>
        </div>

        <div className="quotes-grid">
          {DEMO_TESTIMONIALS.map((entry) => (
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
