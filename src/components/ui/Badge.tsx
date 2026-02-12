import React from 'react';
import { motion } from 'framer-motion';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'accent';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  icon?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: {
    background: 'var(--glass-bg, rgba(255, 255, 255, 0.08))',
    color: 'rgba(255, 255, 255, 0.8)',
    border: '1px solid var(--glass-border, rgba(255, 255, 255, 0.1))',
  },
  success: {
    background: 'rgba(52, 211, 153, 0.12)',
    color: '#6ee7b7',
    border: '1px solid rgba(52, 211, 153, 0.2)',
  },
  warning: {
    background: 'rgba(251, 191, 36, 0.12)',
    color: '#fcd34d',
    border: '1px solid rgba(251, 191, 36, 0.2)',
  },
  danger: {
    background: 'rgba(239, 68, 68, 0.12)',
    color: '#fca5a5',
    border: '1px solid rgba(239, 68, 68, 0.2)',
  },
  info: {
    background: 'rgba(59, 130, 246, 0.12)',
    color: '#93c5fd',
    border: '1px solid rgba(59, 130, 246, 0.2)',
  },
  accent: {
    background: 'rgba(108, 92, 231, 0.15)',
    color: '#a78bfa',
    border: '1px solid rgba(108, 92, 231, 0.25)',
  },
};

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  icon,
  className,
  style,
}) => {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '4px 10px',
    fontSize: '12px',
    fontWeight: 600,
    lineHeight: 1.4,
    borderRadius: '999px',
    letterSpacing: '0.02em',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    whiteSpace: 'nowrap' as const,
    ...variantStyles[variant],
    ...style,
  };

  return (
    <motion.span
      className={className}
      style={baseStyle}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {icon && (
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </span>
      )}
      {children}
    </motion.span>
  );
};

export default Badge;
