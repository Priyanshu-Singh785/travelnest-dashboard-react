import { CARD_TITLES, TRAVELER_STORIES } from '../data/content';
import Slider from './Slider';
import { CardSkeleton, RatingStars } from './uiHelpers';

/**
 * Container 6: Traveler Stories animated slider with edge arrows and fade/slide transitions.
 */
export default function Container6Slider({ isLoading }) {
  return (
    <section className="card card--c6" aria-labelledby="c6-title">
      <div className="card__header">
        <h2 id="c6-title" className="card__title">
          {CARD_TITLES.c6}
        </h2>
        <span className="card__tag">Verified</span>
      </div>

      {isLoading ? (
        <CardSkeleton />
      ) : (
        <Slider
          items={TRAVELER_STORIES}
          autoplay={false}
          arrows={true}
          dots={false}
          counter={false}
          keyboardNav={true}
          transitionMode="fade"
          ariaLabel="Traveler stories slider"
          renderItem={(story) => (
            <article className="c6-story">
              <RatingStars rating={story.rating} />
              <blockquote className="c6-story__quote">“{story.quote}”</blockquote>
              <div className="c6-story__author">
                <span className="c6-story__avatar" aria-hidden="true">
                  {story.avatarInitials}
                </span>
                <div className="c6-story__meta">
                  <strong className="c6-story__name">{story.name}</strong>
                  <span className="c6-story__city">{story.city}</span>
                  <span className="c6-story__trip">{story.trip}</span>
                </div>
              </div>
            </article>
          )}
        />
      )}
    </section>
  );
}
