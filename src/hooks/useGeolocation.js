import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_CENTER } from '../utils/demoData';

export function useGeolocation() {
  const [position, setPosition] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      setLoading(false);
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
        setError(null);
        setLoading(false);
      },
      (err) => {
        setError(err.message || 'Location denied');
        setPosition(DEFAULT_CENTER);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const lat = position?.lat ?? DEFAULT_CENTER.lat;
  const lng = position?.lng ?? DEFAULT_CENTER.lng;

  return { position, lat, lng, error, loading, refresh };
}
