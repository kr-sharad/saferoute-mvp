import { createContext, useContext } from 'react';
import { useIncidents } from '../hooks/useIncidents';

const IncidentsContext = createContext(null);

export function IncidentsProvider({ children }) {
  const value = useIncidents();
  return (
    <IncidentsContext.Provider value={value}>{children}</IncidentsContext.Provider>
  );
}

export function useIncidentsContext() {
  const ctx = useContext(IncidentsContext);
  if (!ctx) throw new Error('useIncidentsContext requires IncidentsProvider');
  return ctx;
}
