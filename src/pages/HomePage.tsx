import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BannerCarousel from '../components/home/BannerCarousel';
import CategoryGrid from '../components/home/CategoryGrid';
import ProductGrid from '../components/home/ProductGrid';
import { useStore } from '../store/useStore';

const HomePage = () => {
  const navigate = useNavigate();
  const { products, searchQuery, setSearchQuery } = useStore();

  const topRated = useMemo(
    () => [...products].sort((a, b) => b.rating - a.rating).slice(0, 6),
    [products]
  );

  const discounted = useMemo(
    () => products.filter((p) => p.originalPrice).slice(0, 6),
    [products]
  );

  const styles: Record<string, React.CSSProperties> = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      paddingBottom: '24px',
    },
    searchWrapper: {
      padding: '0 16px',
      paddingTop: '16px',
    },
    searchBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-full)',
      padding: '0 16px',
      height: '44px',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      cursor: 'pointer',
    },
    searchIcon: {
      flexShrink: 0,
      color: 'var(--text-tertiary)',
    },
    searchInput: {
      flex: 1,
      border: 'none',
      background: 'transparent',
      outline: 'none',
      fontSize: '15px',
      fontWeight: 500,
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-family)',
    },
  };

  const handleSearchFocus = () => {
    navigate('/search');
  };

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div style={styles.container}>
        <div style={styles.searchWrapper}>
          <div style={styles.searchBar} onClick={handleSearchFocus}>
            <Search size={18} style={styles.searchIcon} />
            <input
              style={styles.searchInput}
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={handleSearchFocus}
              readOnly
            />
          </div>
        </div>

        <BannerCarousel />

        <CategoryGrid />

        <ProductGrid
          products={topRated}
          title="Популярное"
          showAll="/catalog"
        />

        {discounted.length > 0 && (
          <ProductGrid
            products={discounted}
            title="Со скидкой"
            showAll="/catalog"
          />
        )}
      </div>
    </motion.div>
  );
};

export default HomePage;
