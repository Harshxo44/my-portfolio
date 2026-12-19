import { useEffect, useRef, useState } from 'react';

const MESSAGES = [
  '> connection restored. welcome back.',
  '> operator detected. session resumed.',
  '> personal.system is still running.',
  '> welcome back, explorer.',
];
const LOST_TITLE = 'connection lost...';

export function TabConnectionToast() {
  const [message, setMessage] = useState('');
  const dismissTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    let originalTitle = document.title;
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    const originalIcon = favicon?.getAttribute('href');
    const restoreIcon = () => {
      if (favicon && originalIcon) favicon.setAttribute('href', originalIcon);
    };
    let away = false;
    let hiddenAt = 0;
    let lastNotice = -Infinity;
    let messageIndex = 0;

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (away) return;
        away = true;
        hiddenAt = performance.now();
        originalTitle = document.title;
        document.title = LOST_TITLE;
        favicon?.setAttribute('href', '/favicon-offline.svg');
        clearTimeout(dismissTimer.current);
        setMessage('');
        return;
      }
      if (document.visibilityState !== 'visible' || !away) return;
      away = false;
      document.title = originalTitle;
      restoreIcon();
      const now = performance.now();
      // Ignore accidental flicks and keep rapid returns from producing a toast storm.
      if (now - hiddenAt < 500 || now - lastNotice < 4000) return;
      lastNotice = now;
      setMessage(MESSAGES[messageIndex % MESSAGES.length]);
      messageIndex += 1;
      dismissTimer.current = setTimeout(() => setMessage(''), 3000);
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      clearTimeout(dismissTimer.current);
      if (away && document.title === LOST_TITLE) document.title = originalTitle;
      restoreIcon();
    };
  }, []);

  return <div className="connection-toast-region">
    <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{message}</span>
    {message && <div className="connection-toast">
      <span aria-hidden="true">{message}</span>
      <button type="button" aria-label="Dismiss connection notification" onClick={() => {
        clearTimeout(dismissTimer.current);
        setMessage('');
      }}>×</button>
    </div>}
  </div>;
}
