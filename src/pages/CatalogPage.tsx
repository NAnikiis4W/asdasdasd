import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { useStore } from '../store/useStore';
import { categories } from '../data/categories';

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, searchQuery } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc' | 'rating'>('default');
  const [showSort, setShowSort] = useState(false);

  const activeCategory = searchParams.get('category') || 'all';

  const allCategories = useMemo(
    () => [{ id: 'all', name: 'Все' }, ...categories.map((c) => ({ id: c.id, name: c.name }))],
    []
  );

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'price_asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
    }

    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  const handleCategoryTap = (catId: string) => {
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const sortOptions = [
    { value: 'default', label: 'По умолчанию' },
    { value: 'price_asc', label: 'Цена: по возрастанию' },
    { value: 'price_desc', label: 'Цена: по убыванию' },
    { value: 'rating', label: 'По рейтингу' },
  ];

  const styles: Record<string, React.CSSProperties> = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      padding: '16px 0',
    },
    chipsScroll: {
      display: 'flex',
      overflowX: 'auto',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
      gap: '8px',
      padding: '0 16px',
      WebkitOverflowScrolling: 'touch',
    },
    chip: {
      flexShrink: 0,
      padding: '8px 16px',
      borderRadius: 'var(--radius-full)',
      fontSize: '13px',
      fontWeight: 600,
      border: '1px solid var(--glass-border)',
      background: 'var(--glass-bg)',
      color: 'var(--text-secondary)',
      cursor: 'pointer',
      transition: 'var(--transition-fast)',
      whiteSpace: 'nowrap',
    },
    chipActive: {
      background: 'var(--accent-primary)',
      color: '#ffffff',
      borderColor: 'var(--accent-primary)',
    },
    toolbar: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px',
    },
    productCount: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
    },
    sortBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      padding: '8px 12px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      fontSize: '13px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      cursor: 'pointer',
      position: 'relative',
    },
    sortDropdown: {
      position: 'absolute',
      top: '100%',
      right: 0,
      marginTop: '8px',
      background: 'var(--color-bg-card)',
      border: '1px solid var(--glass-border-strong)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-elevated)',
      zIndex: 50,
      overflow: 'hidden',
      minWidth: '200px',
    },
    sortOption: {
      padding: '12px 16px',
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-primary)',
      cursor: 'pointer',
      transition: 'var(--transition-fast)',
      display: 'block',
      width: '100%',
      textAlign: 'left' as const,
      background: 'transparent',
      border: 'none',
    },
    sortOptionActive: {
      color: 'var(--accent-primary)',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '12px',
      padding: '0 16px',
    },
    empty: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 16px',
      gap: '12px',
    },
    emptyText: {
      fontSize: '16px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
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
        <div ref={scrollRef} style={styles.chipsScroll}>
          {allCategories.map((cat) => (
            <button
              key={cat.id}
              style={{
                ...styles.chip,
                ...(activeCategory === cat.id ? styles.chipActive : {}),
              }}
              onClick={() => handleCategoryTap(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div style={styles.toolbar}>
          <p style={styles.productCount}>
            {filtered.length} {filtered.length === 1 ? 'товар' : 'товаров'}
          </p>
          <div style={{ position: 'relative' }}>
            <button style={styles.sortBtn} onClick={() => setShowSort(!showSort)}>
              <LayoutGrid size={16} />
              Сортировка
            </button>
            {showSort && (
              <div style={styles.sortDropdown}>
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    style={{
                      ...styles.sortOption,
                      ...(sortBy === opt.value ? styles.sortOptionActive : {}),
                    }}
                    onClick={() => {
                      setSortBy(opt.value as typeof sortBy);
                      setShowSort(false);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div style={styles.grid}>
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={styles.empty}>
            <LayoutGrid size={48} color="var(--text-tertiary)" />
            <p style={styles.emptyText}>Товары не найдены</p>
          </div>
        )}
      </div>

      <style>{`div::-webkit-scrollbar { display: none; }`}</style>
    </motion.div>
  );
};

export default CatalogPage;
