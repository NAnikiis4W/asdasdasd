import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { banners } from '../../data/mockData';

const BannerCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const bannerWidth = container.scrollWidth / banners.length;
    container.scrollTo({ left: bannerWidth * index, behavior: 'smooth' });
  }, []);

  const startAutoScroll = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % banners.length;
        scrollToIndex(next);
        return next;
      });
    }, 5000);
  }, [scrollToIndex]);

  const stopAutoScroll = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll();
  }, [startAutoScroll, stopAutoScroll]);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const bannerWidth = container.scrollWidth / banners.length;
    const index = Math.round(container.scrollLeft / bannerWidth);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  const handleTouchStart = () => {
    stopAutoScroll();
  };

  const handleTouchEnd = () => {
    startAutoScroll();
  };

  const styles: Record<string, React.CSSProperties> = {
    wrapper: {
      position: 'relative',
      width: '100%',
    },
    scrollContainer: {
      display: 'flex',
      overflowX: 'auto',
      scrollSnapType: 'x mandatory',
      WebkitOverflowScrolling: 'touch',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
      gap: '12px',
      paddingLeft: '16px',
      paddingRight: '16px',
    },
    banner: {
      flexShrink: 0,
      width: 'calc(100vw - 32px)',
      height: '140px',
      borderRadius: 'var(--radius-lg)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      padding: '20px 24px',
      scrollSnapAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      cursor: 'pointer',
    },
    title: {
      fontSize: '18px',
      fontWeight: 700,
      color: '#ffffff',
      margin: 0,
      lineHeight: 1.2,
      textShadow: '0 1px 3px rgba(0,0,0,0.2)',
    },
    subtitle: {
      fontSize: '13px',
      fontWeight: 400,
      color: 'rgba(255, 255, 255, 0.8)',
      margin: '6px 0 0 0',
      lineHeight: 1.4,
      textShadow: '0 1px 2px rgba(0,0,0,0.15)',
    },
    dotsContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '6px',
      marginTop: '12px',
    },
    dot: {
      width: '6px',
      height: '6px',
      borderRadius: 'var(--radius-full)',
      transition: 'var(--transition-base)',
      cursor: 'pointer',
      border: 'none',
      padding: 0,
    },
    dotActive: {
      width: '20px',
      height: '6px',
      borderRadius: '3px',
      background: 'var(--accent-primary)',
    },
    dotInactive: {
      background: 'var(--text-tertiary)',
    },
  };

  return (
    <motion.div
      style={styles.wrapper}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div
        ref={scrollRef}
        style={styles.scrollContainer}
        onScroll={handleScroll}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            style={{
              ...styles.banner,
              background: banner.gradient,
            }}
          >
            <h3 style={styles.title}>{banner.title}</h3>
            <p style={styles.subtitle}>{banner.subtitle}</p>
          </div>
        ))}
      </div>

      <div style={styles.dotsContainer}>
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            style={{
              ...styles.dot,
              ...(index === activeIndex ? styles.dotActive : styles.dotInactive),
            }}
            onClick={() => {
              scrollToIndex(index);
              setActiveIndex(index);
              stopAutoScroll();
              startAutoScroll();
            }}
          />
        ))}
      </div>

      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </motion.div>
  );
};

export default BannerCarousel;
