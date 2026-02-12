import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Plus, Minus, X, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { useTelegram } from '../hooks/useTelegram';

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity, clearCart, getCartTotal } = useStore();
  const { haptic } = useTelegram();

  const formatPrice = (price: number): string => price.toLocaleString('ru-RU');

  const itemsTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const deliveryTotal = useMemo(
    () => cart.reduce((sum, item) => sum + (item.selectedDelivery?.price || 0), 0),
    [cart]
  );

  const commission = useMemo(() => Math.round(itemsTotal * 0.03), [itemsTotal]);

  const grandTotal = useMemo(
    () => itemsTotal + deliveryTotal + commission,
    [itemsTotal, deliveryTotal, commission]
  );

  const handleQuantityChange = (productId: string, newQty: number) => {
    haptic('light');
    if (newQty <= 0) {
      removeFromCart(productId);
    } else {
      updateCartQuantity(productId, newQty);
    }
  };

  const handleRemove = (productId: string) => {
    haptic('medium');
    removeFromCart(productId);
  };

  const styles: Record<string, React.CSSProperties> = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      padding: '16px',
    },
    title: {
      fontSize: '24px',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: 0,
    },
    emptyState: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 16px',
      gap: '16px',
    },
    emptyTitle: {
      fontSize: '18px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
    },
    emptyBtn: {
      padding: '12px 24px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--gradient-primary)',
      color: '#ffffff',
      fontSize: '15px',
      fontWeight: 600,
      border: 'none',
      cursor: 'pointer',
    },
    cartItem: {
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '12px',
      display: 'flex',
      gap: '12px',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
    },
    itemImage: {
      width: '80px',
      height: '80px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--product-image-bg)',
      flexShrink: 0,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    itemPlaceholder: {
      fontSize: '10px',
      fontWeight: 500,
      color: 'var(--text-tertiary)',
      textAlign: 'center',
      padding: '4px',
    },
    itemContent: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      minWidth: 0,
    },
    itemHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '8px',
    },
    itemTitle: {
      fontSize: '14px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
      lineHeight: 1.3,
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
    },
    removeBtn: {
      width: '28px',
      height: '28px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--glass-bg)',
      border: '1px solid var(--glass-border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      flexShrink: 0,
      padding: 0,
    },
    itemPrice: {
      fontSize: '16px',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: 0,
    },
    quantityRow: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    quantityControls: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    qtyBtn: {
      width: '32px',
      height: '32px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--glass-bg)',
      border: '1px solid var(--glass-border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      padding: 0,
    },
    qtyText: {
      fontSize: '16px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
      minWidth: '20px',
      textAlign: 'center',
    },
    summaryCard: {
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
    summaryRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    summaryLabel: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
    },
    summaryValue: {
      fontSize: '14px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
    },
    summaryDivider: {
      height: '1px',
      background: 'var(--glass-border)',
    },
    summaryTotalLabel: {
      fontSize: '16px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
    },
    summaryTotalValue: {
      fontSize: '18px',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: 0,
    },
    checkoutBtn: {
      width: '100%',
      height: '52px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--gradient-primary)',
      color: '#ffffff',
      fontSize: '16px',
      fontWeight: 600,
      border: 'none',
      cursor: 'pointer',
      marginTop: '4px',
    },
  };

  if (cart.length === 0) {
    return (
      <motion.div
        className="page"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div style={styles.container}>
          <h1 style={styles.title}>Корзина</h1>
          <div style={styles.emptyState}>
            <ShoppingCart size={48} color="var(--text-tertiary)" />
            <p style={styles.emptyTitle}>Корзина пуста</p>
            <button style={styles.emptyBtn} onClick={() => navigate('/catalog')}>
              Перейти в каталог
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div style={styles.container}>
        <h1 style={styles.title}>Корзина</h1>

        {cart.map((item) => (
          <div key={item.product.id} style={styles.cartItem}>
            <div style={styles.itemImage}>
              {item.product.images[0] ? (
                <img
                  src={item.product.images[0]}
                  alt={item.product.title}
                  style={styles.itemImg}
                />
              ) : (
                <span style={styles.itemPlaceholder}>{item.product.title}</span>
              )}
            </div>

            <div style={styles.itemContent}>
              <div style={styles.itemHeader}>
                <p style={styles.itemTitle}>{item.product.title}</p>
                <button
                  style={styles.removeBtn}
                  onClick={() => handleRemove(item.product.id)}
                >
                  <X size={14} color="var(--text-secondary)" />
                </button>
              </div>

              <div style={styles.quantityRow}>
                <p style={styles.itemPrice}>
                  {formatPrice(item.product.price * item.quantity)} {'\u20BD'}
                </p>
                <div style={styles.quantityControls}>
                  <button
                    style={styles.qtyBtn}
                    onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                  >
                    <Minus size={16} color="var(--text-primary)" />
                  </button>
                  <span style={styles.qtyText}>{item.quantity}</span>
                  <button
                    style={styles.qtyBtn}
                    onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                  >
                    <Plus size={16} color="var(--text-primary)" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div style={styles.summaryCard}>
          <div style={styles.summaryRow}>
            <p style={styles.summaryLabel}>Товары</p>
            <p style={styles.summaryValue}>{formatPrice(itemsTotal)} {'\u20BD'}</p>
          </div>
          <div style={styles.summaryRow}>
            <p style={styles.summaryLabel}>Доставка</p>
            <p style={styles.summaryValue}>
              {deliveryTotal > 0 ? `${formatPrice(deliveryTotal)} \u20BD` : 'Бесплатно'}
            </p>
          </div>
          <div style={styles.summaryRow}>
            <p style={styles.summaryLabel}>Комиссия (3%)</p>
            <p style={styles.summaryValue}>{formatPrice(commission)} {'\u20BD'}</p>
          </div>
          <div style={styles.summaryDivider} />
          <div style={styles.summaryRow}>
            <p style={styles.summaryTotalLabel}>Итого</p>
            <p style={styles.summaryTotalValue}>{formatPrice(grandTotal)} {'\u20BD'}</p>
          </div>
        </div>

        <button style={styles.checkoutBtn}>
          Оформить заказ
        </button>
      </div>
    </motion.div>
  );
};

export default CartPage;
