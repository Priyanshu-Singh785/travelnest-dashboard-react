import { CARD_TITLES, TOP_PICKS_SLIDES } from '../data/content';
import Slider from './Slider';
import { CardSkeleton, FavoriteButton, RatingStars, TravelImage } from './uiHelpers';

/**
 * Container 3: Top Picks This Week arrow slider with edge circular buttons,
 * dark gradient overlay showing destination & country, metadata chips, and description.
 */
export default function Container3Slider({ isLoading, favoriteIds, onToggleFavorite }) {
  return (
    <section className="card card--c3" aria-labelledby="c3-title">
      <div className="card__header">
        <h2 id="c3-title" className="card__title">
          {CARD_TITLES.c3}
        </h2>
      </div>

      {isLoading ? (
        <CardSkeleton />
      ) : (
        <Slider
          items={TOP_PICKS_SLIDES}
          autoplay={false}
          arrows={true}
          dots={false}
          counter={true}
          keyboardNav={true}
          ariaLabel="Top picks this week slider"
          renderItem={(slide) => (
            <figure className="c3-slide">
              <div className="c3-slide__media media-frame">
                <TravelImage
                  src={slide.image}
                  alt={slide.alt}
                  className="c3-slide__img"
                />
                <div className="media-top-bar">
                  <span
                    className={`status-pill ${
                      slide.badge === 'New' ? 'status-pill--new' : 'status-pill--popular'
                    }`}
                  >
                    {slide.badge}
                  </span>
                  <FavoriteButton
                    isFavorite={favoriteIds.includes(slide.id)}
                    onToggle={() => onToggleFavorite(slide.id, `${slide.name}, ${slide.country}`)}
                    label={`${slide.name}, ${slide.country}`}
                  />
                </div>
                <div className="media-bottom-overlay">
                  <strong className="media-bottom-overlay__name">{slide.name}</strong>
                  <span className="media-bottom-overlay__country">{slide.country}</span>
                </div>
              </div>

              <figcaption className="c3-slide__caption">
                <div className="meta-row">
                  <span className="meta-price">{slide.price}</span>
                  <span className="meta-dot" aria-hidden="true">•</span>
                  <span className="meta-duration">{slide.duration}</span>
                  <RatingStars rating={slide.rating} compact />
                </div>
                <p className="c3-slide__text">{slide.description}</p>
              </figcaption>
            </figure>
          )}
        />
      )}
    </section>
  );
}
