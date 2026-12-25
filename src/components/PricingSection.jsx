import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function PricingSection({ onJumpToBooking, onOpenRateList }) {
  const { t, data } = useLanguage();
  const categories = data.pricingCategories;
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);

  const activeCategory =
    categories.find((cat) => cat.id === activeCategoryId) || categories[0];

  return (
    <section
      id="pricing"
      className="band"
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="pricing-heading">{t.pricing.title}</h2>
          <p className="lead">{t.pricing.lead}</p>
        </div>

        <div className="pricing-notice" role="note">
          <Info size={18} strokeWidth={2} aria-hidden="true" />
          <div>
            <p>
              <strong>{t.pricing.noticeStrong}</strong> {t.pricing.noticeBody}
            </p>
          </div>
        </div>

        <div className="pricing-toolbar">
          <div
            className="pricing-tabs"
            role="tablist"
            aria-label={t.pricing.tabsAria}
          >
            {categories.map((category) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`tariff-tab-${category.id}`}
                  aria-selected={isActive}
                  aria-controls={`tariff-panel-${category.id}`}
                  className={`filter-pill${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveCategoryId(category.id)}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="btn btn--ice"
            onClick={onOpenRateList}
          >
            <span>{t.pricing.rateListCta}</span>
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div
          id={`tariff-panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`tariff-tab-${activeCategory.id}`}
          className="tariff-wrap"
        >
          <table className="tariff-table">
            <thead>
              <tr>
                <th scope="col">{t.pricing.colService}</th>
                <th scope="col">{t.pricing.colDepartment}</th>
                <th scope="col">{t.pricing.colIncludes}</th>
                <th scope="col" className="num">{t.pricing.colCharge}</th>
                <th scope="col">{t.pricing.colAction}</th>
              </tr>
            </thead>
            <tbody>
              {activeCategory.rows.map((row, idx) => (
                <tr key={idx}>
                  <td data-label={t.pricing.mobileLabelService}>
                    <strong>{row.service}</strong>
                  </td>
                  <td data-label={t.pricing.mobileLabelDept}>{row.department}</td>
                  <td data-label={t.pricing.mobileLabelIncludes}>{row.includes}</td>
                  <td data-label={t.pricing.mobileLabelCharge} className="num tariff-table__price">
                    <div>{row.charge}</div>
                    <span className="demo-rate-label">{t.pricing.demoRateLabel}</span>
                  </td>
                  <td data-label={t.pricing.mobileLabelAction}>
                    <button
                      type="button"
                      className="table-action-link"
                      onClick={onJumpToBooking}
                    >
                      {t.pricing.requestSlot}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
