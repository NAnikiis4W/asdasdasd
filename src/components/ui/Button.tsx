import React from 'react';
import { motion } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  style?: React.CSSProperties;
}

const sizeMap: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: '8px 16px', fontSize: '13px', borderRadius: 'var(--radius-sm)', minHeight: '34px' },
  md: { padding: '11px 22px', fontSize: '15px', borderRadius: 'var(--radius-md)', minHeight: '44px' },
  lg: { padding: '14px 28px', fontSize: '17px', borderRadius: 'var(--radius-md)', minHeight: '52px' },
};

const variantMap: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: 'var(--gradient-primary)',
    color: 'var(--text-on-accent)',
    border: 'none',
  },
  secondary: {
    background: 'var(--glass-bg)',
    color: 'var(--text-primary)',
    border: '1px solid var(--glass-border)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-primary)',
    border: '1px solid transparent',
  },
  danger: {
    background: 'var(--discount-bg)',
    color: 'var(--accent-danger)',
    border: '1px solid transparent',
  },
};

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  iconLeft,
  iconRight,
  onClick,
  type = 'button',
  style,
}) => {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      onClick={isDisabled ? undefined : onClick}
      whileTap={isDisabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        fontWeight: 500,
        fontFamily: 'inherit',
        letterSpacing: '-0.01em',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        width: fullWidth ? '100%' : 'auto',
        opacity: isDisabled ? 0.5 : 1,
        WebkitTapHighlightColor: 'transparent',
        lineHeight: 1.2,
        ...sizeMap[size],
        ...variantMap[variant],
        ...style,
      }}
    >
      {loading ? (
        <div style={{
          width: 18, height: 18, borderRadius: '50%',
          border: '2px solid rgba(255,255,255,0.25)',
          borderTopColor: '#fff',
          animation: 'spin 0.7s linear infinite',
        }} />
      ) : (
        <>
          {iconLeft && <span style={{ display: 'flex', alignItems: 'center' }}>{iconLeft}</span>}
          <span>{children}</span>
          {iconRight && <span style={{ display: 'flex', alignItems: 'center' }}>{iconRight}</span>}
        </>
      )}
    </motion.button>
  );
};

export default Button;
