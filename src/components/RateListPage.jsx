import { ArrowLeft, CalendarPlus, Info } from 'lucide-react';
import {
  LANGUAGES,
  MULTILINGUAL_RATE_CATEGORIES,
  RATE_LIST_UI,
} from '../data/multilingualData';

export default function RateListPage({
  language,
  onLanguageChange,
  onBackHome,
  onBookService,
}) {
  const ui = RATE_LIST_UI[language] || RATE_LIST_UI.en;

  return (
    <div className="rate-page" lang={language}>
      <section className="band band--ice rate-page__hero" aria-labelledby="rate-page-title">
        <div className="container">
          <div className="rate-page__topbar">
            <button
              type="button"
              className="btn btn--quiet"
              onClick={onBackHome}
            >
              <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" />
              <span>{ui.backHome}</span>
            </button>

            <div
              className="lang-tabs"
              role="tablist"
              aria-label="Rate list language selection"
            >
              {LANGUAGES.map((lang) => {
                const isActive = language === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    role="tab"
                    id={`rate-lang-tab-${lang.id}`}
                    aria-selected={isActive}
                    className={`lang-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => onLanguageChange(lang.id)}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="split-header rate-page__header">
            <h1 id="rate-page-title" className="rate-page__title">
              {ui.title}
            </h1>
            <p className="lead">{ui.subtitle}</p>
          </div>

          <div className="rate-demo-banner" role="note">
            <Info size={20} strokeWidth={2} aria-hidden="true" />
            <p>{ui.noticeBanner}</p>
          </div>

          <nav className="rate-jump-nav" aria-label={ui.jumpHeading}>
            <span className="rate-jump-nav__label">{ui.jumpHeading}:</span>
            <div className="rate-jump-nav__links">
              {MULTILINGUAL_RATE_CATEGORIES.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="rate-jump-pill"
                >
                  {category.title[language]}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </section>

      <section className="band" aria-label={ui.title}>
        <div className="container rate-categories">
          {MULTILINGUAL_RATE_CATEGORIES.map((category) => (
            <section
              key={category.id}
              id={category.id}
              className="rate-category-block"
              aria-labelledby={`heading-${category.id}`}
            >
              <div className="rate-category-block__head">
                <h2 id={`heading-${category.id}`}>{category.title[language]}</h2>
                <button
                  type="button"
                  className="btn btn--ice"
                  onClick={() => onBookService(category.departmentId)}
                >
                  <CalendarPlus size={16} strokeWidth={2} aria-hidden="true" />
                  <span>{ui.bookCta}</span>
                </button>
              </div>

              <div className="tariff-wrap">
                <table className="tariff-table rate-table">
                  <thead>
                    <tr>
                      <th scope="col">{ui.colService}</th>
                      <th scope="col">{ui.colDescription}</th>
                      <th scope="col" className="num">{ui.colRate}</th>
                      <th scope="col">{ui.colStatus}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.items.map((item) => (
                      <tr key={item.id}>
                        <td data-label={ui.colService}>
                          <strong>{item.name[language]}</strong>
                        </td>
                        <td data-label={ui.colDescription}>
                          {item.description[language]}
                        </td>
                        <td
                          data-label={ui.colRate}
                          className="num tariff-table__price"
                        >
                          {item.price}
                        </td>
                        <td data-label={ui.colStatus}>
                          <span className="demo-rate-label">{ui.rateTag}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}

          <div className="rate-disclaimer-foot" role="note">
            <p>{ui.disclaimerFoot}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
