import { WHY_TRAVELNEST } from '../data/content';
import { CardSkeleton, TravelImage } from './uiHelpers';

/**
 * Container 2: Why TravelNest card with rounded top photo, concise 3-line value copy,
 * trust metrics row, and card heading.
 */
export default function Container2Info({ isLoading }) {
  return (
    <section className="card card--c2" aria-labelledby="c2-title">
      {isLoading ? (
        <CardSkeleton variant="tall" />
      ) : (
        <>
          <div className="c2-body">
            <div className="c2-media">
              <TravelImage
                src={WHY_TRAVELNEST.image}
                alt={WHY_TRAVELNEST.alt}
                className="c2-media__img"
              />
            </div>

            <div className="c2-copy-block">
              <h2 id="c2-title" className="card__title">
                {WHY_TRAVELNEST.title}
              </h2>
              <p className="c2-text">{WHY_TRAVELNEST.copy}</p>
            </div>
          </div>

          <dl className="c2-stats">
            {WHY_TRAVELNEST.stats.map((stat) => (
              <div key={stat.id} className="c2-stat">
                <dt className="c2-stat__label">{stat.label}</dt>
                <dd className="c2-stat__value">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </section>
  );
}
