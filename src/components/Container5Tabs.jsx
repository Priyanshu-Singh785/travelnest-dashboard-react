import { CARD_TITLES, TRIP_PLAN_TABS } from '../data/content';
import { CardSkeleton } from './uiHelpers';

/**
 * Container 5: Plan Your Trip segmented A/B tabs ("Trip Details" & "Itinerary")
 * with a "Book Now" action button that triggers a success toast.
 */
export default function Container5Tabs({ isLoading, activeTab, onSelectTab, onBookNow }) {
  const tabs = ['A', 'B'];
  const details = TRIP_PLAN_TABS.A;
  const itinerary = TRIP_PLAN_TABS.B;

  return (
    <section className="card card--c5" aria-labelledby="c5-title">
      <div className="c5-tabs" role="tablist" aria-label="Trip planning sections">
        {tabs.map((tabKey) => {
          const isSelected = activeTab === tabKey;
          return (
            <button
              key={tabKey}
              type="button"
              role="tab"
              id={`c5-tab-${tabKey}`}
              aria-selected={isSelected}
              aria-controls="c5-tabpanel"
              className={`c5-tabs__btn ${isSelected ? 'c5-tabs__btn--active' : ''}`}
              onClick={() => onSelectTab(tabKey)}
            >
              {TRIP_PLAN_TABS[tabKey].label}
            </button>
          );
        })}
      </div>

      <div className="c5-body">
        {isLoading ? (
          <CardSkeleton />
        ) : (
          <>
            <h2 id="c5-title" className="card__title">
              {CARD_TITLES.c5}
            </h2>

            <div
              id="c5-tabpanel"
              role="tabpanel"
              aria-labelledby={`c5-tab-${activeTab}`}
              className="c5-panel"
            >
              {activeTab === 'A' ? (
                <>
                  <p className="c5-panel__subtitle">{details.destination}</p>
                  <div className="c5-facts">
                    <div className="c5-fact">
                      <span className="c5-fact__label">Price</span>
                      <strong className="c5-fact__val">{details.price}</strong>
                    </div>
                    <div className="c5-fact">
                      <span className="c5-fact__label">Duration</span>
                      <strong className="c5-fact__val">{details.duration}</strong>
                    </div>
                    <div className="c5-fact">
                      <span className="c5-fact__label">Group</span>
                      <strong className="c5-fact__val">{details.groupSize}</strong>
                    </div>
                  </div>

                  <ul className="c5-included">
                    {details.included.map((item) => (
                      <li key={item} className="c5-included__item">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#16a34a"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <p className="c5-panel__subtitle">{itinerary.destination}</p>
                  <ol className="c5-timeline">
                    {itinerary.days.map((step) => (
                      <li key={step.day} className="c5-timeline__item">
                        <span className="c5-timeline__day">{step.day}</span>
                        <div className="c5-timeline__content">
                          <strong className="c5-timeline__title">{step.title}</strong>
                          <p className="c5-timeline__detail">{step.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </div>

            <button
              type="button"
              className="btn-primary c5-book-btn"
              onClick={() => onBookNow(details.destination)}
            >
              Book Now
            </button>
          </>
        )}
      </div>
    </section>
  );
}
