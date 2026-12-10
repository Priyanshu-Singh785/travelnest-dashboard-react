import { useCallback, useEffect, useState } from 'react';
import { useSwipe } from '../hooks/useSwipe';

/**
 * Reusable Slider component shared by Containers 1, 3, and 6.
 * Supports autoplay with pause-on-hover, semi-transparent backdrop-blurred arrows,
 * pill dot indicators, slide counter, touch swipe gestures, keyboard ArrowLeft/ArrowRight,
 * and slide or fade transitions.
 */
export default function Slider({
  items = [],
  autoplay = false,
  arrows = false,
  dots = false,
  counter = false,
  keyboardNav = false,
  transitionMode = 'slide',
  ariaLabel = 'Content slider',
  renderItem,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = items.length;
  const safeIndex = count > 0 ? currentIndex % count : 0;

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goTo = useCallback(
    (index) => {
      if (index < 0 || index >= count) return;
      setCurrentIndex(index);
    },
    [count]
  );

  // Autoplay interval with pause-on-hover/focus and cleanup
  useEffect(() => {
    if (!autoplay || isPaused || count <= 1) {
      return undefined;
    }

    const delay = typeof autoplay === 'number' ? autoplay : 4000;
    const intervalId = window.setInterval(goNext, delay);

    return () => window.clearInterval(intervalId);
  }, [autoplay, isPaused, count, goNext]);

  const swipeHandlers = useSwipe({
    onSwipeLeft: goNext,
    onSwipeRight: goPrev,
  });

  const handleKeyDown = (event) => {
    if (!keyboardNav) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  if (count === 0) {
    return null;
  }

  return (
    <div
      className={`slider slider--${transitionMode}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={keyboardNav ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => autoplay && setIsPaused(true)}
      onMouseLeave={() => autoplay && setIsPaused(false)}
      onFocus={() => autoplay && setIsPaused(true)}
      onBlur={() => autoplay && setIsPaused(false)}
      {...swipeHandlers}
    >
      {counter && (
        <div className="slider__counter" aria-live="polite">
          {safeIndex + 1} / {count}
        </div>
      )}

      <div className="slider__body">
        {arrows && (
          <button
            type="button"
            className="slider__arrow slider__arrow--prev"
            aria-label="Previous slide"
            onClick={goPrev}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}

        <div className="slider__viewport">
          {transitionMode === 'fade' ? (
            <div className="slider__fade-stage">
              {items.map((item, index) => (
                <div
                  key={item.id || index}
                  className={`slider__fade-slide ${
                    index === safeIndex ? 'slider__fade-slide--active' : ''
                  }`}
                  aria-hidden={index !== safeIndex}
                >
                  {renderItem(item, index, index === safeIndex)}
                </div>
              ))}
            </div>
          ) : (
            <div
              className="slider__track"
              style={{ transform: `translateX(-${safeIndex * 100}%)` }}
            >
              {items.map((item, index) => (
                <div
                  key={item.id || index}
                  className="slider__slide"
                  aria-hidden={index !== safeIndex}
                >
                  {renderItem(item, index, index === safeIndex)}
                </div>
              ))}
            </div>
          )}
        </div>

        {arrows && (
          <button
            type="button"
            className="slider__arrow slider__arrow--next"
            aria-label="Next slide"
            onClick={goNext}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

      {dots && (
        <div className="slider__dots" role="tablist" aria-label="Slide pagination">
          {items.map((item, index) => (
            <button
              key={item.id || index}
              type="button"
              role="tab"
              aria-selected={index === safeIndex}
              aria-label={`Go to slide ${index + 1}`}
              className={`slider__dot ${index === safeIndex ? 'slider__dot--active' : ''}`}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
