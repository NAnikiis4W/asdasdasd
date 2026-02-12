import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Smartphone,
  Shirt,
  Sparkles,
  Sofa,
  Dumbbell,
  Car,
  Baby,
  Apple,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { categories } from '../../data/categories';

const iconMap: Record<string, LucideIcon> = {
  smartphone: Smartphone,
  shirt: Shirt,
  sparkles: Sparkles,
  sofa: Sofa,
  dumbbell: Dumbbell,
  car: Car,
  baby: Baby,
  apple: Apple,
};

const CategoryGrid: React.FC = () => {
  const navigate = useNavigate();

  const handleCategoryTap = (categoryId: string) => {
    navigate(`/catalog?category=${categoryId}`);
  };

  const styles: Record<string, React.CSSProperties> = {
    wrapper: {
      width: '100%',
    },
    scrollContainer: {
      display: 'flex',
      overflowX: 'auto',
      scrollSnapType: 'x mandatory',
      WebkitOverflowScrolling: 'touch',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
      gap: '10px',
      paddingLeft: '16px',
      paddingRight: '16px',
    },
    card: {
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      padding: '12px 16px',
      background: 'var(--glass-bg)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      scrollSnapAlign: 'start',
      textAlign: 'center' as const,
      minWidth: '80px',
    },
    name: {
      fontSize: '12px',
      fontWeight: 500,
      color: 'var(--text-primary)',
      margin: 0,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: '100%',
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as const } },
  };

  return (
    <div style={styles.wrapper}>
      <motion.div
        style={styles.scrollContainer}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {categories.map((category) => {
          const IconComponent = iconMap[category.icon];
          return (
            <motion.div
              key={category.id}
              style={styles.card}
              variants={itemVariants}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCategoryTap(category.id)}
            >
              {IconComponent && (
                <IconComponent size={20} color={category.color} strokeWidth={1.5} />
              )}
              <p style={styles.name}>{category.name}</p>
            </motion.div>
          );
        })}
      </motion.div>

      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default CategoryGrid;
