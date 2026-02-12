import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Shield, Truck, Package, Clock, MapPin } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { useTelegram } from '../hooks/useTelegram';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, favorites, toggleFavorite } = useStore();
  const { haptic } = useTelegram();
  const scrollRef = useRef<HTMLDivElement>(null);

  const product = useMemo(() => products.find((p) => p.id === id), [products, id]);

  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  if (!product) {
    return (
      <motion.div
        className="page"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div style={{ padding: '16px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px', fontWeight: 500 }}>
            Товар не найден
          </p>
        </div>
      </motion.div>
    );
  }

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const formatPrice = (price: number): string => price.toLocaleString('ru-RU');

  const handleAddToCart = () => {
    haptic('medium');
    addToCart(product);
  };

  const deliveryTypeLabels: Record<string, { label: string; icon: React.ReactNode; desc: string }> = {
    warehouse: {
      label: 'Со склада',
      icon: <Package size={18} color="var(--accent-success)" />,
      desc: 'Товар отправляется с локального склада в России. Быстрая доставка.',
    },
    direct: {
      label: 'Напрямую от поставщика',
      icon: <Truck size={18} color="var(--accent-primary)" />,
      desc: 'Товар отправляется напрямую от поставщика через карго-партнеров.',
    },
    cargo: {
      label: 'Карго доставка',
      icon: <Truck size={18} color="var(--accent-warning, #FDCB6E)" />,
      desc: 'Международная карго-доставка через проверенных партнеров.',
    },
  };

  const deliveryInfo = deliveryTypeLabels[product.deliveryType] || deliveryTypeLabels.warehouse;

  const styles: Record<string, React.CSSProperties> = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      paddingBottom: '100px',
    },
    backBtn: {
      position: 'fixed',
      top: 'calc(var(--safe-area-top) + 12px)',
      left: '12px',
      zIndex: 30,
      width: '40px',
      height: '40px',
      borderRadius: 'var(--radius-full)',
      background: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
    },
    imageScroll: {
      display: 'flex',
      overflowX: 'auto',
      scrollSnapType: 'x mandatory',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
      WebkitOverflowScrolling: 'touch',
    },
    imageSlide: {
      flexShrink: 0,
      width: '100vw',
      aspectRatio: '1 / 1',
      scrollSnapAlign: 'center',
      overflow: 'hidden',
      backgroundColor: 'var(--product-image-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    imagePlaceholder: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      textAlign: 'center',
      padding: '20px',
    },
    content: {
      padding: '20px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    productTitle: {
      fontSize: '18px',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: 0,
      lineHeight: 1.35,
    },
    priceSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      flexWrap: 'wrap',
    },
    price: {
      fontSize: '24px',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: 0,
    },
    originalPrice: {
      fontSize: '16px',
      fontWeight: 500,
      color: 'var(--text-tertiary)',
      margin: 0,
      textDecoration: 'line-through',
    },
    discountBadge: {
      padding: '4px 10px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--discount-bg)',
      color: 'var(--discount-text)',
      fontSize: '13px',
      fontWeight: 700,
    },
    ratingRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    ratingText: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
    },
    description: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
      lineHeight: 1.6,
    },
    sellerCard: {
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
    },
    sellerHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    sellerAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--gradient-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px',
      fontWeight: 700,
      color: '#ffffff',
      flexShrink: 0,
    },
    sellerInfo: {
      flex: 1,
    },
    sellerName: {
      fontSize: '15px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    sellerMeta: {
      fontSize: '12px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: '2px 0 0 0',
    },
    sellerStats: {
      display: 'flex',
      gap: '16px',
    },
    sellerStat: {
      fontSize: '12px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
    },
    sellerStatValue: {
      fontWeight: 700,
      color: 'var(--text-primary)',
    },
    deliverySection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    deliverySectionTitle: {
      fontSize: '16px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
    },
    deliveryTypeCard: {
      background: 'var(--glass-bg)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-md)',
      padding: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    deliveryTypeText: {
      flex: 1,
    },
    deliveryTypeLabel: {
      fontSize: '14px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
    },
    deliveryTypeDesc: {
      fontSize: '12px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: '2px 0 0 0',
      lineHeight: 1.4,
    },
    deliveryOption: {
      background: 'var(--glass-bg)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-md)',
      padding: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    deliveryOptionLeft: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2px',
    },
    deliveryOptionName: {
      fontSize: '14px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
    },
    deliveryOptionDays: {
      fontSize: '12px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    },
    deliveryOptionRoute: {
      fontSize: '11px',
      fontWeight: 500,
      color: 'var(--accent-primary-light)',
      margin: '2px 0 0 0',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    },
    deliveryOptionPrice: {
      fontSize: '14px',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: 0,
    },
    tagsRow: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '6px',
    },
    tag: {
      padding: '4px 10px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--glass-bg)',
      border: '1px solid var(--glass-border)',
      fontSize: '12px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
    },
    stickyBottom: {
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      padding: '12px 16px',
      paddingBottom: 'calc(var(--bottom-nav-height) + var(--safe-area-bottom) + 12px)',
      background: 'var(--color-bg)',
      borderTop: '1px solid var(--glass-border)',
      zIndex: 20,
    },
    addToCartBtn: {
      width: '100%',
      height: '52px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--gradient-primary)',
      color: '#ffffff',
      fontSize: '16px',
      fontWeight: 600,
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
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
        <button style={styles.backBtn} onClick={() => navigate(-1)}>
          <ArrowLeft size={22} color="#ffffff" />
        </button>

        <div ref={scrollRef} style={styles.imageScroll}>
          {product.images.map((img, idx) => (
            <div key={idx} style={styles.imageSlide}>
              {!imgErrors[idx] ? (
                <img
                  src={img}
                  alt={`${product.title} ${idx + 1}`}
                  style={styles.image}
                  onError={() => setImgErrors((prev) => ({ ...prev, [idx]: true }))}
                />
              ) : (
                <span style={styles.imagePlaceholder}>{product.title}</span>
              )}
            </div>
          ))}
        </div>
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>

        <div style={styles.content}>
          <h1 style={styles.productTitle}>{product.title}</h1>

          <div style={styles.priceSection}>
            <p style={styles.price}>{formatPrice(product.price)} \u20BD</p>
            {product.originalPrice && (
              <p style={styles.originalPrice}>
                {formatPrice(product.originalPrice)} \u20BD
              </p>
            )}
            {discountPercent > 0 && (
              <span style={styles.discountBadge}>-{discountPercent}%</span>
            )}
          </div>

          <div style={styles.ratingRow}>
            <Star size={16} color="#FDCB6E" fill="#FDCB6E" />
            <span style={styles.ratingText}>
              {product.rating} ({product.reviewCount} отзывов)
            </span>
          </div>

          <p style={styles.description}>{product.description}</p>

          <div style={styles.sellerCard}>
            <div style={styles.sellerHeader}>
              <div style={styles.sellerAvatar}>
                {product.seller.name.charAt(0)}
              </div>
              <div style={styles.sellerInfo}>
                <p style={styles.sellerName}>
                  {product.seller.name}
                  {product.seller.verified && (
                    <Shield size={14} color="var(--accent-primary)" fill="var(--accent-primary)" />
                  )}
                </p>
                <p style={styles.sellerMeta}>{product.seller.country}</p>
              </div>
            </div>
            <div style={styles.sellerStats}>
              <p style={styles.sellerStat}>
                Рейтинг: <span style={styles.sellerStatValue}>{product.seller.rating}</span>
              </p>
              <p style={styles.sellerStat}>
                Продажи: <span style={styles.sellerStatValue}>{product.seller.salesCount.toLocaleString('ru-RU')}</span>
              </p>
            </div>
          </div>

          <div style={styles.deliverySection}>
            <p style={styles.deliverySectionTitle}>Тип доставки</p>
            <div style={styles.deliveryTypeCard}>
              {deliveryInfo.icon}
              <div style={styles.deliveryTypeText}>
                <p style={styles.deliveryTypeLabel}>{deliveryInfo.label}</p>
                <p style={styles.deliveryTypeDesc}>{deliveryInfo.desc}</p>
              </div>
            </div>
          </div>

          <div style={styles.deliverySection}>
            <p style={styles.deliverySectionTitle}>Варианты доставки</p>
            {product.deliveryOptions.map((opt) => (
              <div key={opt.id} style={styles.deliveryOption}>
                <div style={styles.deliveryOptionLeft}>
                  <p style={styles.deliveryOptionName}>{opt.name}</p>
                  <p style={styles.deliveryOptionDays}>
                    <Clock size={12} color="var(--text-tertiary)" />
                    {opt.estimatedDays.min}-{opt.estimatedDays.max} дней
                  </p>
                  {opt.route && (
                    <p style={styles.deliveryOptionRoute}>
                      <MapPin size={11} color="var(--accent-primary-light)" />
                      {opt.route}
                    </p>
                  )}
                </div>
                <p style={styles.deliveryOptionPrice}>
                  {opt.price > 0 ? `${formatPrice(opt.price)} \u20BD` : 'Бесплатно'}
                </p>
              </div>
            ))}
          </div>

          {product.tags.length > 0 && (
            <div style={styles.tagsRow}>
              {product.tags.map((tag) => (
                <span key={tag} style={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={styles.stickyBottom}>
        <button style={styles.addToCartBtn} onClick={handleAddToCart}>
          В корзину -- {formatPrice(product.price)} \u20BD
        </button>
      </div>
    </motion.div>
  );
};

export default ProductPage;
