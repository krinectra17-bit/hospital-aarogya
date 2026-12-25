import { ArrowUpRight, ReceiptText } from 'lucide-react';
import { TRANSPARENT_BILLING_DATA } from '../data/multilingualData';

export default function TransparentBilling({ onOpenRateList }) {
  return (
    <div className="billing-section" id="transparent-billing">
      <div className="billing-section__header">
        <div className="billing-section__title-row">
          <ReceiptText size={22} strokeWidth={1.9} aria-hidden="true" />
          <h3>{TRANSPARENT_BILLING_DATA.heading}</h3>
        </div>
        <p>{TRANSPARENT_BILLING_DATA.intro}</p>
      </div>

      <div className="billing-grid">
        <div className="billing-block">
          <h4>Itemised bill components</h4>
          <dl className="billing-dl">
            {TRANSPARENT_BILLING_DATA.itemisedParts.map((part) => (
              <div className="billing-dl__row" key={part.component}>
                <dt>{part.component}</dt>
                <dd>{part.detail}</dd>
              </div>
            ))}
          </dl>

          <h4 className="billing-subhead">Billing transparency practices</h4>
          <ul className="billing-commitments">
            {TRANSPARENT_BILLING_DATA.commitments.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="billing-cta-wrap">
            <button
              type="button"
              className="btn btn--ice"
              onClick={onOpenRateList}
            >
              <span>Open full Multilingual Rate List</span>
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="billing-block">
          <h4>Illustrative treatment-wise estimate overview</h4>
          <div className="tariff-wrap">
            <table className="tariff-table billing-table">
              <thead>
                <tr>
                  <th scope="col">Treatment / Procedure (Demo)</th>
                  <th scope="col">Care Setting</th>
                  <th scope="col" className="num">Sample Estimate</th>
                </tr>
              </thead>
              <tbody>
                {TRANSPARENT_BILLING_DATA.treatmentEstimates.map((est) => (
                  <tr key={est.treatment}>
                    <td data-label="Treatment">
                      <strong>{est.treatment}</strong>
                    </td>
                    <td data-label="Care setting">{est.setting}</td>
                    <td data-label="Sample estimate" className="num tariff-table__price">
                      {est.range}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="billing-faqs">
        <h4>Patient billing FAQs</h4>
        <div className="faq-list">
          {TRANSPARENT_BILLING_DATA.faqs.map((faq) => (
            <details className="faq-item" key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
