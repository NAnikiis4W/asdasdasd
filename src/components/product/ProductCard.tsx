import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Product } from '../../types';
import { useStore } from '../../store/useStore';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite, addToCart } = useStore();
  const isFavorite = favorites.includes(product.id);
  const [imgError, setImgError] = useState(false);

  const discountPercent =
    product.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const formatPrice = (price: number): string => {
    return price.toLocaleString('ru-RU');
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  const imageUrl = product.images?.[0];

  const styles: Record<string, React.CSSProperties> = {
    card: {
      background: 'var(--product-card-bg)',
      border: '1px solid var(--product-card-border)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-card)',
      overflow: 'hidden',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
    },
    imageContainer: {
      position: 'relative',
      width: '100%',
      aspectRatio: '1 / 1',
      overflow: 'hidden',
      backgroundColor: 'var(--product-image-bg)',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
    },
    imagePlaceholder: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      textAlign: 'center' as const,
      padding: '12px',
      background: 'var(--product-image-bg)',
    },
    favoriteBtn: {
      position: 'absolute',
      top: '8px',
      right: '8px',
      width: '32px',
      height: '32px',
      borderRadius: 'var(--radius-full)',
      background: 'rgba(0, 0, 0, 0.35)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      zIndex: 2,
      padding: 0,
    },
    discountBadge: {
      position: 'absolute',
      top: '8px',
      left: '8px',
      background: 'var(--discount-bg)',
      color: 'var(--discount-text)',
      fontSize: '11px',
      fontWeight: 700,
      padding: '3px 8px',
      borderRadius: 'var(--radius-full)',
      zIndex: 2,
      lineHeight: '1.3',
    },
    content: {
      padding: '12px',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      flex: 1,
    },
    title: {
      fontSize: '13px',
      fontWeight: 500,
      color: 'var(--text-primary)',
      margin: 0,
      lineHeight: '1.35',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
    priceRow: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '6px',
      flexWrap: 'wrap',
    },
    price: {
      fontSize: '16px',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: 0,
      lineHeight: 1,
    },
    originalPrice: {
      fontSize: '12px',
      fontWeight: 400,
      color: 'var(--text-tertiary)',
      margin: 0,
      textDecoration: 'line-through',
      lineHeight: 1,
    },
    ratingRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '3px',
    },
    ratingText: {
      fontSize: '11px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
    },
    sellerRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '3px',
    },
    sellerName: {
      fontSize: '11px',
      fontWeight: 400,
      color: 'var(--text-secondary)',
      margin: 0,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: '100%',
    },
    addToCartBtn: {
      width: '100%',
      height: '34px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--accent-primary)',
      color: '#ffffff',
      fontWeight: 500,
      fontSize: '13px',
      border: 'none',
      cursor: 'pointer',
      marginTop: '4px',
      transition: 'var(--transition-fast)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  };

  return (
    <motion.div
      style={styles.card}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={handleCardClick}
    >
      <div style={styles.imageContainer}>
        {imageUrl && !imgError ? (
          <img
            src={imageUrl}
            alt={product.title}
            style={styles.image}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div style={styles.imagePlaceholder}>{product.title}</div>
        )}

        <motion.button
          style={styles.favoriteBtn}
          whileTap={{ scale: 1.2 }}
          onClick={handleFavoriteClick}
        >
          <Heart
            size={16}
            color={isFavorite ? '#FF6B6B' : '#ffffff'}
            fill={isFavorite ? '#FF6B6B' : 'none'}
          />
        </motion.button>

        {discountPercent > 0 && (
          <div style={styles.discountBadge}>-{discountPercent}%</div>
        )}
      </div>

      <div style={styles.content}>
        <p style={styles.title}>{product.title}</p>

        <div style={styles.priceRow}>
          <p style={styles.price}>
            {formatPrice(product.price)} {product.currency === 'RUB' ? '\u20BD' : product.currency}
          </p>
          {product.originalPrice && (
            <p style={styles.originalPrice}>
              {formatPrice(product.originalPrice)} {'\u20BD'}
            </p>
          )}
        </div>

        <div style={styles.ratingRow}>
          <Star size={12} color="#FDCB6E" fill="#FDCB6E" />
          <span style={styles.ratingText}>
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        <div style={styles.sellerRow}>
          <span style={styles.sellerName}>{product.seller.name}</span>
          {product.seller.verified && (
            <CheckCircle size={12} color="var(--accent-primary)" />
          )}
        </div>

        <button style={styles.addToCartBtn} onClick={handleAddToCart}>
          В корзину
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
