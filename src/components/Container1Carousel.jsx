import { CARD_TITLES, CAROUSEL_SLIDES } from '../data/content';
import Slider from './Slider';
import { CardSkeleton, FavoriteButton, RatingStars, TravelImage } from './uiHelpers';

/**
 * Container 1: Featured Destinations carousel (4s auto-play, 3 pill dots,
 * pause on hover, swipe support, Ken Burns zoom, dark gradient caption, favorite toggle).
 */
export default function Container1Carousel({ isLoading, favoriteIds, onToggleFavorite }) {
  return (
    <section className="card card--c1" aria-labelledby="c1-title">
      <div className="card__header">
        <h2 id="c1-title" className="card__title">
          {CARD_TITLES.c1}
        </h2>
        <span className="card__tag">Curated Escapes</span>
      </div>

      {isLoading ? (
        <CardSkeleton />
      ) : (
        <Slider
          items={CAROUSEL_SLIDES}
          autoplay={4000}
          dots={true}
          arrows={false}
          counter={false}
          ariaLabel="Featured destinations carousel"
          renderItem={(slide, _index, isActive) => (
            <figure className={`c1-slide ${isActive ? 'c1-slide--active' : ''}`}>
              <div className="media-frame">
                <TravelImage
                  src={slide.image}
                  alt={slide.alt}
                  className="c1-slide__img"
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
                <figcaption className="c1-slide__overlay">
                  <div className="c1-slide__top-row">
                    <div>
                      <strong className="c1-slide__title">{slide.name}</strong>
                      <span className="c1-slide__country">{slide.country}</span>
                    </div>
                    <div className="c1-slide__meta">
                      <span className="c1-slide__price">{slide.price}</span>
                      <span className="c1-slide__duration">{slide.duration}</span>
                    </div>
                  </div>
                  <p className="c1-slide__desc">{slide.description}</p>
                  <div className="c1-slide__rating">
                    <RatingStars rating={slide.rating} compact />
                  </div>
                </figcaption>
              </div>
            </figure>
          )}
        />
      )}
    </section>
  );
}
