import { useRef } from 'react';

/**
 * Custom hook that detects horizontal touch/pointer swipe gestures.
 * Calls onSwipeLeft or onSwipeRight when horizontal drag distance exceeds threshold.
 *
 * @param {Object} options
 * @param {Function} [options.onSwipeLeft] - Callback when user swipes left (next slide).
 * @param {Function} [options.onSwipeRight] - Callback when user swipes right (previous slide).
 * @param {number} [options.threshold=45] - Minimum horizontal distance in pixels to trigger a swipe.
 * @returns {Object} Touch event handlers to spread onto a container element.
 */
export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 45 } = {}) {
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  const onTouchStart = (event) => {
    if (!event.touches || event.touches.length === 0) return;
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const onTouchEnd = (event) => {
    if (touchStartX.current === null || !event.changedTouches || event.changedTouches.length === 0) {
      return;
    }

    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    const deltaY = event.changedTouches[0].clientY - touchStartY.current;

    // Only trigger swipe if horizontal movement dominates vertical scrolling
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) >= threshold) {
      if (deltaX < 0 && onSwipeLeft) {
        onSwipeLeft();
      } else if (deltaX > 0 && onSwipeRight) {
        onSwipeRight();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  return {
    onTouchStart,
    onTouchEnd,
  };
}
