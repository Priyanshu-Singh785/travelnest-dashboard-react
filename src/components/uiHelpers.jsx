import { IMAGE_FALLBACK_DATA_URI } from '../data/content';

/**
 * Image wrapper enforcing lazy loading and a soft gradient fallback on error.
 */
export function TravelImage({ src, alt, className = '' }) {
  const handleError = (event) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.src = IMAGE_FALLBACK_DATA_URI;
  };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={handleError}
    />
  );
}

/**
 * Renders SVG star icons for either a full 5-star strip or a compact single-star rating badge.
 */
export function RatingStars({ rating, compact = false }) {
  if (compact) {
    return (
      <span className="rating-badge" aria-label={`Rated ${rating} out of 5`}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="#f59e0b"
          stroke="#f59e0b"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
        <span>{Number(rating).toFixed(1)}</span>
      </span>
    );
  }

  const stars = [1, 2, 3, 4, 5];
  return (
    <span className="star-row" aria-label={`Rated ${rating} out of 5 stars`}>
      {stars.map((star) => (
        <svg
          key={star}
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill={star <= Math.round(rating) ? '#f59e0b' : 'none'}
          stroke="#f59e0b"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  );
}

/**
 * Heart favorite toggle button with pop animation when saved.
 */
export function FavoriteButton({ isFavorite, onToggle, label }) {
  return (
    <button
      type="button"
      className={`fav-btn ${isFavorite ? 'fav-btn--active' : ''}`}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? `Remove ${label} from favorites` : `Save ${label} to favorites`}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={isFavorite ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}

/**
 * Loading skeleton placeholder displayed briefly on initial mount.
 */
export function CardSkeleton({ variant = 'default' }) {
  return (
    <div className="skeleton-wrap" aria-hidden="true">
      <div className="skeleton skeleton--title" />
      <div className={`skeleton skeleton--media ${variant === 'tall' ? 'skeleton--media-tall' : ''}`} />
      <div className="skeleton skeleton--line" />
      <div className="skeleton skeleton--line skeleton--line-short" />
    </div>
  );
}
