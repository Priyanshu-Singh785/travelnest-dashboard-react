import { useMemo, useState } from 'react';
import {
  CAROUSEL_SLIDES,
  SITE_META,
  SPOTLIGHT_DESTINATION,
  TOP_PICKS_SLIDES,
} from '../data/content';

/**
 * Production top header with hamburger toggle (<1024px), logo + TravelNest wordmark,
 * collapsible search bar with live destination matches, favorites counter,
 * notification bell with badge, and profile avatar.
 */
export default function Header({
  isSidebarOpen,
  onToggleSidebar,
  hamburgerRef,
  favoritesCount,
  searchQuery,
  onSearchChange,
  onNotify,
}) {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const searchableDestinations = useMemo(() => {
    const all = [...CAROUSEL_SLIDES, ...TOP_PICKS_SLIDES, SPOTLIGHT_DESTINATION];
    const seen = new Set();
    return all.filter((item) => {
      if (seen.has(item.name)) return false;
      seen.add(item.name);
      return true;
    });
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!trimmedQuery) return [];
    return searchableDestinations.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmedQuery) ||
        item.country.toLowerCase().includes(trimmedQuery)
    );
  }, [trimmedQuery, searchableDestinations]);

  const handleSelectResult = (item) => {
    onNotify(`${item.name}, ${item.country} — ${item.price} (${item.duration})`, 'info');
    onSearchChange('');
    setIsMobileSearchOpen(false);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (matches.length > 0) {
      handleSelectResult(matches[0]);
    } else if (trimmedQuery) {
      onNotify(`No direct match for "${searchQuery.trim()}"`, 'info');
    }
  };

  const renderDropdown = () => {
    if (!trimmedQuery) return null;
    return (
      <div className="search-dropdown" role="listbox" aria-label="Matching destinations">
        {matches.length > 0 ? (
          matches.slice(0, 5).map((item) => (
            <button
              key={item.id}
              type="button"
              className="search-dropdown__item"
              onClick={() => handleSelectResult(item)}
            >
              <span>
                <strong>{item.name}</strong>, {item.country}
              </span>
              <span>{item.price}</span>
            </button>
          ))
        ) : (
          <div className="search-dropdown__empty">
            No destinations matching “{searchQuery.trim()}”
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <div className="site-header__left">
          <button
            ref={hamburgerRef}
            type="button"
            className="hamburger-btn"
            aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isSidebarOpen}
            aria-controls="sidebar-nav"
            onClick={onToggleSidebar}
          >
            <span className="hamburger-btn__line" aria-hidden="true" />
            <span className="hamburger-btn__line" aria-hidden="true" />
            <span className="hamburger-btn__line" aria-hidden="true" />
          </button>

          <a href="#main-content" className="brand-link">
            <span className="brand-mark" aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            </span>
            <span className="site-header__title">{SITE_META.title}</span>
          </a>
        </div>

        {/* Desktop / Tablet inline search input */}
        <div className="header-search-wrap header-search--desktop">
          <form
            className="header-search__form"
            role="search"
            onSubmit={handleSearchSubmit}
          >
            <span className="header-search__icon" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              type="search"
              className="header-search__input"
              placeholder="Search Santorini, Kyoto, Bali..."
              aria-label="Search destinations"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </form>
          {renderDropdown()}
        </div>

        <div className="site-header__right">
          {/* Mobile search toggle */}
          <button
            type="button"
            className="icon-btn icon-btn--mobile-search"
            aria-label="Toggle search"
            aria-expanded={isMobileSearchOpen}
            onClick={() => setIsMobileSearchOpen((prev) => !prev)}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {/* Favorites counter */}
          <button
            type="button"
            className="fav-pill"
            aria-label={`${favoritesCount} saved destinations`}
            onClick={() =>
              onNotify(
                favoritesCount > 0
                  ? `You have ${favoritesCount} saved destination${favoritesCount === 1 ? '' : 's'}.`
                  : 'Tap the heart on any destination to save it.',
                'info'
              )
            }
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill={favoritesCount > 0 ? '#e11d48' : 'none'}
              stroke={favoritesCount > 0 ? '#e11d48' : 'currentColor'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className="fav-pill__count">{favoritesCount}</span>
          </button>

          {/* Notification bell with badge */}
          <button
            type="button"
            className="icon-btn icon-btn--bell"
            aria-label="Notifications (2 unread)"
            onClick={() =>
              onNotify('2 new seasonal offers available for Kyoto & Maldives.', 'info')
            }
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="bell-badge" aria-hidden="true">
              2
            </span>
          </button>

          {/* Profile avatar */}
          <div
            className="user-avatar"
            title={`${SITE_META.userName} (${SITE_META.userTier})`}
            aria-label={`Signed in as ${SITE_META.userName}`}
          >
            {SITE_META.userInitials}
          </div>
        </div>
      </div>

      {/* Expandable mobile search bar */}
      {isMobileSearchOpen && (
        <div className="header-search-wrap header-search--mobile">
          <form role="search" onSubmit={handleSearchSubmit}>
            <input
              type="search"
              className="header-search__input"
              placeholder="Search destinations..."
              aria-label="Search destinations"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              autoFocus
            />
          </form>
          {renderDropdown()}
        </div>
      )}
    </header>
  );
}
