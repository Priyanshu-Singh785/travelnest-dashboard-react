import { SPOTLIGHT_DESTINATION } from '../data/content';
import { CardSkeleton, FavoriteButton, RatingStars, TravelImage } from './uiHelpers';

/**
 * Container 4: Destination Spotlight static showcase card with favorite toggle,
 * destination overlay, rating, price, duration, and editorial summary.
 */
export default function Container4Static({ isLoading, favoriteIds, onToggleFavorite }) {
  const spot = SPOTLIGHT_DESTINATION;

  return (
    <section className="card card--c4" aria-labelledby="c4-title">
      <div className="card__header">
        <h2 id="c4-title" className="card__title">
          {spot.title}
        </h2>
        <span className="card__tag">{spot.badge}</span>
      </div>

      {isLoading ? (
        <CardSkeleton />
      ) : (
        <div className="c4-content">
          <div className="c4-media media-frame">
            <TravelImage
              src={spot.image}
              alt={spot.alt}
              className="c4-media__img"
            />
            <div className="media-top-bar media-top-bar--end">
              <FavoriteButton
                isFavorite={favoriteIds.includes(spot.id)}
                onToggle={() => onToggleFavorite(spot.id, `${spot.name}, ${spot.country}`)}
                label={`${spot.name}, ${spot.country}`}
              />
            </div>
            <div className="media-bottom-overlay">
              <strong className="media-bottom-overlay__name">{spot.name}</strong>
              <span className="media-bottom-overlay__country">{spot.country}</span>
            </div>
          </div>

          <div className="meta-row">
            <span className="meta-price">{spot.price}</span>
            <span className="meta-dot" aria-hidden="true">•</span>
            <span className="meta-duration">{spot.duration}</span>
            <RatingStars rating={spot.rating} compact />
          </div>

          <p className="c4-content__desc">{spot.description}</p>
        </div>
      )}
    </section>
  );
}
