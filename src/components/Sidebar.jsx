import { NAV_ITEMS, SITE_META } from '../data/content';

/**
 * Maps semantic icon identifiers from data/content.js to inline SVG icons.
 */
function NavIcon({ name }) {
  const commonProps = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'home':
      return (
        <svg {...commonProps}>
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'image':
      return (
        <svg {...commonProps}>
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'settings':
    default:
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
  }
}

/**
 * Responsive navigation sidebar:
 * - Slim 80px rail on desktop (>= 1024px) with purple left active bar and hover tooltips
 * - Off-canvas drawer on tablet/mobile (< 1024px) with focus trap target and member upgrade card
 */
export default function Sidebar({
  isOpen,
  activeNav,
  onSelectNav,
  onClose,
  drawerRef,
  onUpgradeClick,
}) {
  const handleItemClick = (id) => {
    onSelectNav(id);
    onClose();
  };

  return (
    <aside
      id="sidebar-nav"
      ref={drawerRef}
      tabIndex={-1}
      className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}
      aria-label="Sidebar navigation"
    >
      <div className="sidebar__drawer-header">
        <span className="sidebar__drawer-title">{SITE_META.title}</span>
        <button
          type="button"
          className="sidebar__close-btn"
          aria-label="Close navigation menu"
          onClick={onClose}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <nav className="sidebar__nav" aria-label="Primary navigation">
        <ul className="sidebar__list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <li key={item.id} className="sidebar__item">
                <button
                  type="button"
                  className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleItemClick(item.id)}
                >
                  <span className="sidebar__icon">
                    <NavIcon name={item.icon} />
                  </span>
                  <span className="sidebar__label">{item.label}</span>
                  <span className="sidebar__tooltip" aria-hidden="true">
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile/tablet drawer footer mini-profile & Upgrade card */}
      <div className="sidebar__footer">
        <div className="sidebar__profile">
          <span className="user-avatar user-avatar--sm" aria-hidden="true">
            {SITE_META.userInitials}
          </span>
          <div className="sidebar__profile-info">
            <strong className="sidebar__profile-name">{SITE_META.userName}</strong>
            <span className="sidebar__profile-tier">{SITE_META.userTier}</span>
          </div>
        </div>
        <div className="sidebar__upgrade">
          <p className="sidebar__upgrade-text">
            Unlock VIP lounge passes &amp; zero booking fees.
          </p>
          <button
            type="button"
            className="sidebar__upgrade-btn"
            onClick={() => {
              onUpgradeClick();
              onClose();
            }}
          >
            Upgrade to Nest+
          </button>
        </div>
      </div>
    </aside>
  );
}
