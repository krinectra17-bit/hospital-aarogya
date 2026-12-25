import { ArrowUpRight, ReceiptText } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function TransparentBilling({ onOpenRateList }) {
  const { t, data } = useLanguage();
  const billing = data.transparentBilling;

  return (
    <div className="billing-section" id="transparent-billing">
      <div className="billing-section__header">
        <div className="billing-section__title-row">
          <ReceiptText size={22} strokeWidth={1.9} aria-hidden="true" />
          <h3>{billing.heading}</h3>
        </div>
        <p>{billing.intro}</p>
      </div>

      <div className="billing-grid">
        <div className="billing-block">
          <h4>{t.billingUi.itemisedHeading}</h4>
          <dl className="billing-dl">
            {billing.itemisedParts.map((part) => (
              <div className="billing-dl__row" key={part.component}>
                <dt>{part.component}</dt>
                <dd>{part.detail}</dd>
              </div>
            ))}
          </dl>

          <h4 className="billing-subhead">{t.billingUi.commitmentsHeading}</h4>
          <ul className="billing-commitments">
            {billing.commitments.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="billing-cta-wrap">
            <button
              type="button"
              className="btn btn--ice"
              onClick={onOpenRateList}
            >
              <span>{t.billingUi.openRateListBtn}</span>
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="billing-block">
          <h4>{t.billingUi.estimatesHeading}</h4>
          <div className="tariff-wrap">
            <table className="tariff-table billing-table">
              <thead>
                <tr>
                  <th scope="col">{t.billingUi.colTreatment}</th>
                  <th scope="col">{t.billingUi.colSetting}</th>
                  <th scope="col" className="num">{t.billingUi.colEstimate}</th>
                </tr>
              </thead>
              <tbody>
                {billing.treatmentEstimates.map((est, idx) => (
                  <tr key={idx}>
                    <td data-label={t.billingUi.mobileLabelTreatment}>
                      <strong>{est.treatment}</strong>
                    </td>
                    <td data-label={t.billingUi.mobileLabelSetting}>{est.setting}</td>
                    <td
                      data-label={t.billingUi.mobileLabelEstimate}
                      className="num tariff-table__price"
                    >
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
        <h4>{t.billingUi.faqsHeading}</h4>
        <div className="faq-list">
          {billing.faqs.map((faq) => (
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
