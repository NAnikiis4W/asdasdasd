import { House, Truck, LayoutGrid, Search, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { useNavigate } from 'react-router-dom';

interface TabItem {
  id: string;
  label: string;
  icon: typeof House;
  path: string;
}

const tabs: TabItem[] = [
  { id: 'home', label: '\u0413\u043B\u0430\u0432\u043D\u0430\u044F', icon: House, path: '/' },
  { id: 'logistics', label: '\u041B\u043E\u0433\u0438\u0441\u0442\u0438\u043A\u0430', icon: Truck, path: '/logistics' },
  { id: 'catalog', label: '\u041A\u0430\u0442\u0430\u043B\u043E\u0433', icon: LayoutGrid, path: '/catalog' },
  { id: 'search', label: '\u041F\u043E\u0438\u0441\u043A', icon: Search, path: '/search' },
  { id: 'profile', label: '\u041F\u0440\u043E\u0444\u0438\u043B\u044C', icon: User, path: '/profile' },
];

const springTransition = {
  type: 'spring' as const,
  stiffness: 500,
  damping: 30,
};

const BottomNav = () => {
  const activeTab = useStore((state) => state.activeTab);
  const setActiveTab = useStore((state) => state.setActiveTab);
  const navigate = useNavigate();

  const navStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: 'var(--bottom-nav-height)',
    paddingBottom: 'var(--safe-area-bottom)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    background: 'var(--nav-bg)',
    backdropFilter: 'blur(var(--blur-xl))',
    WebkitBackdropFilter: 'blur(var(--blur-xl))',
    borderTop: '1px solid var(--nav-border)',
    zIndex: 50,
  };

  const handleTabPress = (tab: TabItem) => {
    setActiveTab(tab.id);
    navigate(tab.path);
  };

  return (
    <nav style={navStyle}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;

        const tabButtonStyle: React.CSSProperties = {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
          flex: 1,
          height: '100%',
          position: 'relative',
          cursor: 'pointer',
          background: 'none',
          border: 'none',
          padding: 0,
          WebkitTapHighlightColor: 'transparent',
          outline: 'none',
        };

        const iconWrapperStyle: React.CSSProperties = {
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 28,
          height: 28,
        };

        const labelStyle: React.CSSProperties = {
          fontSize: 11,
          fontWeight: 500,
          fontFamily: "'Inter', sans-serif",
          color: isActive ? 'var(--accent-primary)' : 'var(--text-tertiary)',
          transition: 'color var(--transition-fast)',
          lineHeight: 1,
        };

        const dotStyle: React.CSSProperties = {
          position: 'absolute',
          bottom: -6,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 4,
          height: 3,
          borderRadius: 'var(--radius-full)',
          background: 'var(--accent-primary)',
        };

        return (
          <motion.button
            key={tab.id}
            style={tabButtonStyle}
            onClick={() => handleTabPress(tab)}
            whileTap={{ scale: 0.9 }}
            transition={springTransition}
          >
            <div style={iconWrapperStyle}>
              <motion.div
                animate={{
                  scale: isActive ? 1.05 : 1,
                  color: isActive ? 'var(--accent-primary)' : 'var(--text-tertiary)',
                }}
                transition={springTransition}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon
                  size={20}
                  strokeWidth={1.8}
                  fill={isActive ? 'var(--accent-primary)' : 'none'}
                />
              </motion.div>

              {isActive && (
                <motion.div
                  layoutId="activeTabDot"
                  style={dotStyle}
                  transition={springTransition}
                />
              )}
            </div>

            <span style={labelStyle}>{tab.label}</span>
          </motion.button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
