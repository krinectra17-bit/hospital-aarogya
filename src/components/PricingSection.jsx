import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { PRICING_CATEGORIES } from '../data/hospitalData';

export default function PricingSection({ onJumpToBooking, onOpenRateList }) {
  const [activeCategoryId, setActiveCategoryId] = useState(PRICING_CATEGORIES[0].id);

  const activeCategory =
    PRICING_CATEGORIES.find((cat) => cat.id === activeCategoryId) || PRICING_CATEGORIES[0];

  return (
    <section
      id="pricing"
      className="band"
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <div className="split-header">
          <h2 id="pricing-heading">
            Transparent sample tariff and consultation charges
          </h2>
          <p className="lead">
            Review standard outpatient, imaging, and preventive health check charges before scheduling your visit, or inspect our full Multilingual Rate List.
          </p>
        </div>

        <div className="pricing-notice" role="note">
          <Info size={18} strokeWidth={2} aria-hidden="true" />
          <div>
            <p>
              <strong>ILLUSTRATIVE DEMO PRICE – NOT ACTUAL HOSPITAL RATES.</strong> Sample charges shown for website demonstration only. Actual hospital estimates depend on physician evaluation, consumables, and inpatient ward selection.
            </p>
          </div>
        </div>

        <div className="pricing-toolbar">
          <div
            className="pricing-tabs"
            role="tablist"
            aria-label="Sample tariff categories"
          >
            {PRICING_CATEGORIES.map((category) => {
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
            <span>Open Multilingual Rate List (EN / मराठी / हिंदी)</span>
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
                <th scope="col">Service or consultation</th>
                <th scope="col">Department</th>
                <th scope="col">Scope included</th>
                <th scope="col" className="num">Sample charge (Demo)</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {activeCategory.rows.map((row) => (
                <tr key={row.service}>
                  <td data-label="Service">
                    <strong>{row.service}</strong>
                  </td>
                  <td data-label="Department">{row.department}</td>
                  <td data-label="Scope included">{row.includes}</td>
                  <td data-label="Sample charge" className="num tariff-table__price">
                    <div>{row.charge}</div>
                    <span className="demo-rate-label">
                      ILLUSTRATIVE DEMO PRICE – NOT ACTUAL HOSPITAL RATES.
                    </span>
                  </td>
                  <td data-label="Action">
                    <button
                      type="button"
                      className="table-action-link"
                      onClick={onJumpToBooking}
                    >
                      Request slot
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
