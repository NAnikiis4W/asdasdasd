import { motion } from 'framer-motion';
import { Truck, Package, Globe, MapPin, Clock, DollarSign } from 'lucide-react';
import { cargoRoutes } from '../data/mockData';

const LogisticsPage = () => {
  const steps = [
    {
      num: 1,
      title: 'Найдите поставщика',
      desc: 'Выберите товар от проверенного продавца из каталога или найдите поставщика самостоятельно.',
      icon: Globe,
    },
    {
      num: 2,
      title: 'Выберите маршрут',
      desc: 'Подберите оптимальный карго-маршрут по цене и срокам доставки.',
      icon: MapPin,
    },
    {
      num: 3,
      title: 'Отслеживайте доставку',
      desc: 'Получайте обновления о статусе вашей посылки на каждом этапе.',
      icon: Truck,
    },
  ];

  const styles: Record<string, React.CSSProperties> = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      padding: '16px',
    },
    title: {
      fontSize: '24px',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: 0,
    },
    infoCard: {
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '20px',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
    },
    infoTitle: {
      fontSize: '16px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: '0 0 8px 0',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    infoText: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
      lineHeight: 1.6,
    },
    sectionTitle: {
      fontSize: '20px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
    },
    routeCard: {
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '16px',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    routeHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    routeOriginDest: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    routeCountry: {
      fontSize: '16px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: 0,
    },
    routeArrow: {
      fontSize: '14px',
      fontWeight: 500,
      color: 'var(--text-tertiary)',
      margin: 0,
    },
    routePartner: {
      fontSize: '13px',
      fontWeight: 500,
      color: 'var(--accent-primary-light)',
      margin: 0,
    },
    routeDetails: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px',
    },
    routeDetail: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    routeDetailLabel: {
      fontSize: '13px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
    },
    routeTags: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
    },
    routeTag: {
      fontSize: '11px',
      fontWeight: 600,
      padding: '4px 10px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--glass-bg)',
      border: '1px solid var(--glass-border)',
      color: 'var(--text-secondary)',
    },
    routeTagActive: {
      background: 'rgba(0, 184, 148, 0.12)',
      borderColor: 'rgba(0, 184, 148, 0.3)',
      color: 'var(--accent-success)',
    },
    stepCard: {
      background: 'var(--glass-bg-strong)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '20px',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      display: 'flex',
      gap: '16px',
      alignItems: 'flex-start',
    },
    stepIconWrap: {
      width: '44px',
      height: '44px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--gradient-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    stepContent: {
      flex: 1,
    },
    stepNum: {
      fontSize: '11px',
      fontWeight: 600,
      color: 'var(--accent-primary-light)',
      margin: '0 0 4px 0',
      textTransform: 'uppercase' as const,
      letterSpacing: '0.5px',
    },
    stepTitle: {
      fontSize: '15px',
      fontWeight: 600,
      color: 'var(--text-primary)',
      margin: '0 0 6px 0',
    },
    stepDesc: {
      fontSize: '13px',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      margin: 0,
      lineHeight: 1.5,
    },
    routesList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    stepsSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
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
        <h1 style={styles.title}>Логистика</h1>

        <div style={styles.infoCard}>
          <div style={styles.infoTitle}>
            <Package size={20} color="var(--accent-primary)" />
            Интегрированная логистическая система
          </div>
          <p style={styles.infoText}>
            Мы объединили проверенных карго-партнеров из разных стран, чтобы обеспечить
            надежную доставку товаров. Все маршруты включают таможенное оформление, а для
            большинства направлений доступно страхование груза.
          </p>
        </div>

        <div style={styles.infoCard}>
          <div style={styles.infoTitle}>
            <Globe size={20} color="var(--accent-success)" />
            Два формата работы
          </div>
          <p style={styles.infoText}>
            Продавцы со складом отправляют товары из локальных хранилищ в России.
            Продавцы без склада используют карго-маршруты для прямой доставки от
            поставщика к покупателю.
          </p>
        </div>

        <h2 style={styles.sectionTitle}>Карго маршруты</h2>

        <div style={styles.routesList}>
          {cargoRoutes.map((route) => (
            <div key={route.id} style={styles.routeCard}>
              <div style={styles.routeHeader}>
                <div style={styles.routeOriginDest}>
                  <MapPin size={16} color="var(--accent-primary)" />
                  <span style={styles.routeCountry}>{route.origin}</span>
                  <span style={styles.routeArrow}>-&gt;</span>
                  <span style={styles.routeCountry}>{route.destination}</span>
                </div>
              </div>

              <p style={styles.routePartner}>{route.cargoPartner}</p>

              <div style={styles.routeDetails}>
                <div style={styles.routeDetail}>
                  <Clock size={14} color="var(--text-tertiary)" />
                  <span style={styles.routeDetailLabel}>
                    {route.estimatedDays.min}-{route.estimatedDays.max} дней
                  </span>
                </div>
                <div style={styles.routeDetail}>
                  <DollarSign size={14} color="var(--text-tertiary)" />
                  <span style={styles.routeDetailLabel}>
                    {route.pricePerKg} RUB/кг
                  </span>
                </div>
                <div style={styles.routeDetail}>
                  <Package size={14} color="var(--text-tertiary)" />
                  <span style={styles.routeDetailLabel}>
                    {route.minWeight}-{route.maxWeight} кг
                  </span>
                </div>
              </div>

              <div style={styles.routeTags}>
                {route.customsIncluded && (
                  <span style={{ ...styles.routeTag, ...styles.routeTagActive }}>
                    Таможня включена
                  </span>
                )}
                {route.insuranceIncluded && (
                  <span style={{ ...styles.routeTag, ...styles.routeTagActive }}>
                    Страховка включена
                  </span>
                )}
                {!route.insuranceIncluded && (
                  <span style={styles.routeTag}>Без страховки</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>Как это работает</h2>

        <div style={styles.stepsSection}>
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} style={styles.stepCard}>
                <div style={styles.stepIconWrap}>
                  <Icon size={22} color="#ffffff" />
                </div>
                <div style={styles.stepContent}>
                  <p style={styles.stepNum}>Шаг {step.num}</p>
                  <p style={styles.stepTitle}>{step.title}</p>
                  <p style={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default LogisticsPage;
