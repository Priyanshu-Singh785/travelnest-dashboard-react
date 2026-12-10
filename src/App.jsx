import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Overlay from './components/Overlay';
import Container1Carousel from './components/Container1Carousel';
import Container2Info from './components/Container2Info';
import Container3Slider from './components/Container3Slider';
import Container4Static from './components/Container4Static';
import Container5Tabs from './components/Container5Tabs';
import Container6Slider from './components/Container6Slider';
import Toast from './components/Toast';
import Footer from './components/Footer';
import { useMediaQuery } from './hooks/useMediaQuery';

/**
 * Root TravelNest dashboard application.
 * Manages lifted UI state (drawer, active nav, favorites, search, skeleton loading,
 * Container 5 tab, and stacked toast notifications).
 */
export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [activeTab, setActiveTab] = useState('A');
  const [favoriteIds, setFavoriteIds] = useState(['dest-santorini']);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState([]);

  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const hamburgerRef = useRef(null);
  const drawerRef = useRef(null);
  const wasDrawerOpenRef = useRef(false);
  const toastTimersRef = useRef(new Map());

  // Initial 600ms loading skeleton shimmer
  useEffect(() => {
    const timerId = window.setTimeout(() => setIsLoading(false), 600);
    return () => window.clearTimeout(timerId);
  }, []);

  // Cleanup any pending toast timers on unmount
  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const dismissToast = useCallback((id) => {
    const timerId = toastTimersRef.current.get(id);
    if (timerId) {
      window.clearTimeout(timerId);
      toastTimersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'info') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);

      const timerId = window.setTimeout(() => {
        dismissToast(id);
      }, 3000);
      toastTimersRef.current.set(id, timerId);
    },
    [dismissToast]
  );

  // Lock body scroll & manage focus when mobile/tablet drawer opens or closes
  useEffect(() => {
    const drawerActive = !isDesktop && isSidebarOpen;

    if (drawerActive) {
      document.body.style.overflow = 'hidden';
      drawerRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      if (wasDrawerOpenRef.current && !isDesktop) {
        hamburgerRef.current?.focus();
      }
    }

    wasDrawerOpenRef.current = drawerActive;

    return () => {
      document.body.style.overflow = '';
    };
  }, [isSidebarOpen, isDesktop]);

  // Close the off-canvas drawer on Escape
  useEffect(() => {
    if (!isSidebarOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarOpen]);

  // Auto-close mobile/tablet drawer when resizing to desktop (>= 1024px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleToggleFavorite = (id, label) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        addToast(`Removed ${label} from saved trips.`, 'info');
        return prev.filter((item) => item !== id);
      }
      addToast(`Saved ${label} to your favorites!`, 'success');
      return [...prev, id];
    });
  };

  const handleSelectTab = (tabKey) => {
    setActiveTab(tabKey);
    if (tabKey === 'B') {
      addToast('Viewing 5-day Santorini itinerary timeline.', 'info');
    }
  };

  const handleBookNow = (destinationName) => {
    addToast(`Reservation request started for ${destinationName}!`, 'success');
  };

  return (
    <div className="app-shell">
      <Header
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        hamburgerRef={hamburgerRef}
        favoritesCount={favoriteIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNotify={addToast}
      />

      <Overlay
        isVisible={!isDesktop && isSidebarOpen}
        onClick={() => setIsSidebarOpen(false)}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        onClose={() => setIsSidebarOpen(false)}
        drawerRef={drawerRef}
        onUpgradeClick={() => addToast('Nest+ membership preview coming soon!', 'info')}
      />

      <main className="main-content" id="main-content">
        <div className="dashboard-grid">
          <Container1Carousel
            isLoading={isLoading}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
          <Container2Info isLoading={isLoading} />
          <Container3Slider
            isLoading={isLoading}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
          <Container4Static
            isLoading={isLoading}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
          <Container5Tabs
            isLoading={isLoading}
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            onBookNow={handleBookNow}
          />
          <Container6Slider isLoading={isLoading} />
        </div>

        <Footer />
      </main>

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
