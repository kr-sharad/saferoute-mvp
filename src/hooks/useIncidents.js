import { useState, useEffect, useCallback } from 'react';
import { fetchRecentIncidents } from '../services/firebase';
import { DEMO_INCIDENTS } from '../utils/demoData';

export function useIncidents() {
  const [incidents, setIncidents] = useState(DEMO_INCIDENTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRecentIncidents();
      if (data.length > 0) {
        setIncidents(data);
      } else {
        setIncidents(DEMO_INCIDENTS);
      }
    } catch (e) {
      setError(e.message);
      setIncidents(DEMO_INCIDENTS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const prependIncident = (incident) => {
    setIncidents((prev) => [incident, ...prev.filter((i) => i.id !== incident.id)]);
  };

  return { incidents, loading, error, reload: load, prependIncident };
}
