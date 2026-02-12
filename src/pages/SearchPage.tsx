import { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X, TrendingUp, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { useStore } from '../store/useStore';
import { categories } from '../data/categories';

const popularQueries = ['iPhone', 'Nike', 'Парфюмерия', 'Samsung', 'Dyson', 'MacBook', 'LEGO'];

const SearchPage = () => {
  const navigate = useNavigate();
  const { products, searchQuery, setSearchQuery } = useStore();
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    if (!localQuery.trim()) return [];
    const q = localQuery.toLowerCase();
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, localQuery]);

  const handleQueryChange = (val: string) => {
    setLocalQuery(val);
    setSearchQuery(val);
  };

  const handleClear = () => {
    setLocalQuery('');
    setSearchQuery('');
    inputRef.current?.focus();
  };

  const handlePopularClick = (q: string) => {
    setLocalQuery(q);
    setSearchQuery(q);
  };

  const handleCategoryClick = (catId: string) => {
    navigate(`/catalog?category=${catId}`);
  };

  const hasQuery = localQuery.trim().length > 0;

  const styles: Record<string, React.CSSProperties> = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      padding: '16px',
    },
    searchBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-full)',
      padding: '0 16px',
      height: '48px',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
    },
    searchInput: {
      flex: 1,
      border: 'none',
      background: 'transparent',
      outline: 'none',
      fontSize: '16px',
      fontWeight: 500,
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-family)',
    },
    clearBtn: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '28px',
      height: '28px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--glass-bg)',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      flexShrink: 0,
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    chips: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
    },
    chip: {
      padding: '8px 16px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-primary)',
      cursor: 'pointer',
      transition: 'var(--transition-fast)',
    },
    categoryChip: {
      padding: '10px 16px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-primary)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'var(--transition-fast)',
    },
    catDot: {
      width: '8px',
      height: '8px',
      borderRadius: 'var(--radius-full)',
      flexShrink: 0,
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '12px',
    },
    resultCount: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
    },
    historySection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    historyItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '10px 0',
      borderBottom: '1px solid var(--glass-border)',
    },
    historyText: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
    },
    categoriesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '8px',
    },
    noResults: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 0',
      gap: '12px',
    },
    noResultsText: {
      fontSize: '15px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
      textAlign: 'center',
    },
  };

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div style={styles.container}>
        <div style={styles.searchBar}>
          <Search size={20} color="var(--text-tertiary)" />
          <input
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Поиск товаров..."
            value={localQuery}
            onChange={(e) => handleQueryChange(e.target.value)}
          />
          {hasQuery && (
            <button style={styles.clearBtn} onClick={handleClear}>
              <X size={16} color="var(--text-secondary)" />
            </button>
          )}
        </div>

        {hasQuery ? (
          <>
            <p style={styles.resultCount}>
              {results.length > 0
                ? `Найдено: ${results.length}`
                : 'Ничего не найдено'}
            </p>
            {results.length > 0 ? (
              <div style={styles.grid}>
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div style={styles.noResults}>
                <Search size={48} color="var(--text-tertiary)" />
                <p style={styles.noResultsText}>
                  Попробуйте изменить запрос или выберите категорию
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            <div>
              <div style={{ ...styles.sectionTitle, marginBottom: '12px' }}>
                <TrendingUp size={18} color="var(--accent-primary)" />
                Популярные запросы
              </div>
              <div style={styles.chips}>
                {popularQueries.map((q) => (
                  <button
                    key={q}
                    style={styles.chip}
                    onClick={() => handlePopularClick(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ ...styles.sectionTitle, marginBottom: '12px' }}>
                <Clock size={18} color="var(--text-tertiary)" />
                Недавние поиски
              </div>
              <div style={styles.historySection}>
                <div style={styles.historyItem}>
                  <Clock size={14} color="var(--text-tertiary)" />
                  <p style={styles.historyText}>История поиска пока пуста</p>
                </div>
              </div>
            </div>

            <div>
              <div style={{ ...styles.sectionTitle, marginBottom: '12px' }}>
                Категории
              </div>
              <div style={styles.categoriesGrid}>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    style={styles.categoryChip}
                    onClick={() => handleCategoryClick(cat.id)}
                  >
                    <div style={{ ...styles.catDot, background: cat.color }} />
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default SearchPage;
