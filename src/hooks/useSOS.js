import { useState, useCallback, useRef, useEffect } from 'react';
import { triggerWhatsAppSOS, vibrateSOS } from '../utils/whatsapp';

const COUNTDOWN_SECONDS = 5;

/**
 * Reusable SOS flow: countdown → WhatsApp alert
 */
export function useSOS({ userName, lat, lng, contacts }) {
  const [active, setActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
  const timerRef = useRef(null);
  const intervalRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    timerRef.current = null;
    intervalRef.current = null;
  }, []);

  const cancel = useCallback(() => {
    clearTimers();
    setActive(false);
    setSecondsLeft(COUNTDOWN_SECONDS);
  }, [clearTimers]);

  const fireSOS = useCallback(() => {
    vibrateSOS();
    triggerWhatsAppSOS({ userName, lat, lng, contacts });
    setActive(false);
    setSecondsLeft(COUNTDOWN_SECONDS);
    clearTimers();
  }, [userName, lat, lng, contacts, clearTimers]);

  const start = useCallback(() => {
    clearTimers();
    setActive(true);
    setSecondsLeft(COUNTDOWN_SECONDS);
    vibrateSOS();

    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    timerRef.current = setTimeout(() => {
      fireSOS();
    }, COUNTDOWN_SECONDS * 1000);
  }, [clearTimers, fireSOS]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  return {
    active,
    secondsLeft,
    totalSeconds: COUNTDOWN_SECONDS,
    start,
    cancel,
    fireNow: fireSOS,
  };
}
