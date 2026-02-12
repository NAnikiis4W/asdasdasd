import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import ProductCard from '../product/ProductCard';

interface ProductGridProps {
  products: Product[];
  title: string;
  showAll?: string;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, title, showAll }) => {
  const styles: Record<string, React.CSSProperties> = {
    wrapper: {
      width: '100%',
      padding: '0 16px',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '14px',
    },
    title: {
      fontSize: '18px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
    },
    showAllLink: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--accent-primary)',
      textDecoration: 'none',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '12px',
    },
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <h2 style={styles.title}>{title}</h2>
        {showAll && (
          <Link to={showAll} style={styles.showAllLink}>
            Все
          </Link>
        )}
      </div>

      <div style={styles.grid} className="stagger">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
