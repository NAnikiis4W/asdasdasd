import { useCallback, useEffect, useState } from 'react';
import type { TelegramWebApp } from '../types';

const tg = window.Telegram?.WebApp;

export function useTelegram() {
  const [isReady, setIsReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (tg) {
      tg.ready();
      tg.expand();
      tg.setHeaderColor('#0a0a1a');
      tg.setBackgroundColor('#0a0a1a');
      tg.enableClosingConfirmation();

      try {
        tg.requestFullscreen();
        setIsFullscreen(true);
      } catch {
        // Fullscreen not supported
      }

      setIsReady(true);
    } else {
      setIsReady(true);
    }
  }, []);

  const haptic = useCallback((type: 'light' | 'medium' | 'heavy' = 'light') => {
    tg?.HapticFeedback?.impactOccurred(type);
  }, []);

  const hapticNotification = useCallback((type: 'success' | 'error' | 'warning') => {
    tg?.HapticFeedback?.notificationOccurred(type);
  }, []);

  const hapticSelection = useCallback(() => {
    tg?.HapticFeedback?.selectionChanged();
  }, []);

  const showMainButton = useCallback((text: string, onClick: () => void) => {
    if (tg?.MainButton) {
      tg.MainButton.setText(text);
      tg.MainButton.show();
      tg.MainButton.onClick(onClick);
    }
  }, []);

  const hideMainButton = useCallback(() => {
    tg?.MainButton?.hide();
  }, []);

  const openInvoice = useCallback((url: string): Promise<string> => {
    return new Promise((resolve) => {
      if (tg?.openInvoice) {
        tg.openInvoice(url, (status) => {
          resolve(status);
        });
      } else {
        resolve('unsupported');
      }
    });
  }, []);

  const user = tg?.initDataUnsafe?.user;
  const colorScheme = tg?.colorScheme || 'dark';
  const platform = tg?.platform || 'unknown';
  const viewportHeight = tg?.viewportHeight || window.innerHeight;

  return {
    tg: tg as TelegramWebApp | undefined,
    isReady,
    isFullscreen,
    user,
    colorScheme,
    platform,
    viewportHeight,
    haptic,
    hapticNotification,
    hapticSelection,
    showMainButton,
    hideMainButton,
    openInvoice,
  };
}
