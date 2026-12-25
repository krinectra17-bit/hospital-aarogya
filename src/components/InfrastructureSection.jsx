import { INFRASTRUCTURE_HIGHLIGHTS } from '../data/hospitalData';
import { HOSPITAL_IMAGES } from '../data/hospitalImages';

export default function InfrastructureSection() {
  const [leadFacility, ...secondaryFacilities] = INFRASTRUCTURE_HIGHLIGHTS;
  const leadImage = HOSPITAL_IMAGES[leadFacility.imageKey];

  return (
    <section
      id="facilities"
      className="band band--ice"
      aria-labelledby="facilities-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="facilities-heading">Hospital facilities and clinical infrastructure</h2>
          <p className="lead">
            Purpose-built clinical blocks engineered for infection control, acoustic calm, and rapid cross-departmental transfers.
          </p>
        </div>

        <article className="infra-lead">
          <div className="infra-lead__media">
            <img
              src={leadImage.src}
              width={leadImage.width}
              height={leadImage.height}
              alt={leadFacility.imageAlt}
              decoding="async"
            />
          </div>
          <div className="infra-lead__content">
            <p className="infra-spec">{leadFacility.spec}</p>
            <h3>{leadFacility.title}</h3>
            <p>{leadFacility.detail}</p>
          </div>
        </article>

        <div className="infra-pair">
          {secondaryFacilities.map((facility) => {
            const img = HOSPITAL_IMAGES[facility.imageKey];
            return (
              <article className="infra-secondary" key={facility.title}>
                <div className="infra-secondary__media">
                  <img
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    alt={facility.imageAlt}
                    decoding="async"
                  />
                </div>
                <div className="infra-secondary__body">
                  <p className="infra-spec">{facility.spec}</p>
                  <h3>{facility.title}</h3>
                  <p>{facility.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
