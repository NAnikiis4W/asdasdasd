import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './Header';
import BottomNav from './BottomNav';

const HomePage = lazy(() => import('../../pages/HomePage'));
const LogisticsPage = lazy(() => import('../../pages/LogisticsPage'));
const CatalogPage = lazy(() => import('../../pages/CatalogPage'));
const SearchPage = lazy(() => import('../../pages/SearchPage'));
const ProductPage = lazy(() => import('../../pages/ProductPage'));
const CartPage = lazy(() => import('../../pages/CartPage'));
const FavoritesPage = lazy(() => import('../../pages/FavoritesPage'));
const ProfilePage = lazy(() => import('../../pages/ProfilePage'));
const SellerPage = lazy(() => import('../../pages/SellerPage'));
const SubscriptionPage = lazy(() => import('../../pages/SubscriptionPage'));

const pageVariants = {
  initial: {
    opacity: 0,
    y: 8,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.25,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.15,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const AppLayout = () => {
  const location = useLocation();

  const layoutStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    minHeight: '100vh',
    minBlockSize: '100dvh',
    background: 'var(--color-bg)',
    overflow: 'hidden',
  };

  const mainStyle: React.CSSProperties = {
    paddingTop: 'calc(var(--header-height) + var(--safe-area-top))',
    paddingBottom: 'calc(var(--bottom-nav-height) + var(--safe-area-bottom))',
    minHeight: '100vh',
    minBlockSize: '100dvh',
    position: 'relative',
  };

  const fallbackStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '60vh',
  };

  const spinnerStyle: React.CSSProperties = {
    width: 28,
    height: 28,
    border: '2.5px solid var(--glass-border)',
    borderTopColor: 'var(--accent-primary)',
    borderRadius: 'var(--radius-full)',
    animation: 'appLayoutSpin 0.7s linear infinite',
  };

  return (
    <div style={layoutStyle}>
      <Header />

      <main style={mainStyle}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ width: '100%', minHeight: '100%' }}
          >
            <Suspense
              fallback={
                <div style={fallbackStyle}>
                  <div style={spinnerStyle} />
                  <style>{`@keyframes appLayoutSpin { to { transform: rotate(360deg); } }`}</style>
                </div>
              }
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/logistics" element={<LogisticsPage />} />
                <Route path="/catalog" element={<CatalogPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/seller" element={<SellerPage />} />
                <Route path="/subscription" element={<SubscriptionPage />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav />
    </div>
  );
};

export default AppLayout;
