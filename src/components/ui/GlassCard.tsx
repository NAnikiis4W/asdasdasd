import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  padding?: string | number;
  onClick?: () => void;
  hoverable?: boolean;
  style?: React.CSSProperties;
  animated?: boolean;
  delay?: number;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  padding = '16px',
  onClick,
  hoverable = false,
  style,
  animated = true,
  delay = 0,
}) => {
  return (
    <motion.div
      style={{
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        borderRadius: 'var(--radius-lg)',
        padding: typeof padding === 'number' ? `${padding}px` : padding,
        transition: 'background 0.2s ease, border-color 0.2s ease',
        cursor: onClick || hoverable ? 'pointer' : 'default',
        overflow: 'hidden',
        ...style,
      }}
      onClick={onClick}
      {...(animated ? {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, delay, ease: [0.25, 0.1, 0.25, 1] },
      } : {})}
      {...((hoverable || onClick) ? {
        whileHover: { borderColor: 'var(--glass-border-strong)' },
        whileTap: { scale: 0.98 },
      } : {})}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
