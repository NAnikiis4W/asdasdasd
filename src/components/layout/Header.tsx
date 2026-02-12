import { Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const headerStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: 'var(--header-height)',
    paddingTop: 'var(--safe-area-top)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 20,
    paddingRight: 20,
    background: 'var(--header-bg)',
    backdropFilter: 'blur(var(--blur-xl))',
    WebkitBackdropFilter: 'blur(var(--blur-xl))',
    borderBottom: '1px solid var(--nav-border)',
    zIndex: 50,
  };

  const logoStyle: React.CSSProperties = {
    fontSize: 28,
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    background: 'var(--gradient-primary)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    letterSpacing: '-0.5px',
    userSelect: 'none',
    lineHeight: 1,
  };

  const bellButtonStyle: React.CSSProperties = {
    width: 36,
    height: 36,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius-full)',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    transition: 'var(--transition-base)',
    outline: 'none',
  };

  return (
    <motion.header
      style={headerStyle}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 30,
        mass: 0.8,
      }}
    >
      <motion.span
        style={logoStyle}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
          delay: 0.05,
        }}
      >
        Shoply
      </motion.span>

      <motion.button
        style={bellButtonStyle}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
          delay: 0.1,
        }}
      >
        <Bell size={18} strokeWidth={1.8} />
      </motion.button>
    </motion.header>
  );
};

export default Header;
