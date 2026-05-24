import { useMemo } from 'react';
import AppLayout from '../components/layout/AppLayout';
import SafetyMap from '../components/map/SafetyMap';
import RiskWidget from '../components/risk/RiskWidget';
import SOSButton from '../components/sos/SOSButton';
import SOSCountdown from '../components/sos/SOSCountdown';
import { useGeolocation } from '../hooks/useGeolocation';
import { useIncidentsContext } from '../context/IncidentsContext';
import { useContacts } from '../hooks/useContacts';
import { useSOS } from '../hooks/useSOS';
import { useAuth } from '../context/AuthContext';
import { DANGER_ZONES } from '../utils/demoData';
import { buildHeatmapZones, computeRiskScore } from '../utils/riskAnalysis';

export default function Home() {
  const { profile } = useAuth();
  const { lat, lng, loading: geoLoading, refresh } = useGeolocation();
  const { incidents } = useIncidentsContext();
  const { contacts } = useContacts();

  const zones = useMemo(
    () => buildHeatmapZones(DANGER_ZONES, incidents),
    [incidents]
  );

  const risk = useMemo(
    () => computeRiskScore(lat, lng, zones, incidents),
    [lat, lng, zones, incidents]
  );

  const userName = profile?.name || profile?.displayName || 'SafeRoute user';

  const sos = useSOS({ userName, lat, lng, contacts });

  return (
    <AppLayout className="flex flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-navy-950/90 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-white">
              Safe<span className="text-accent-light">Route</span>
            </h1>
            <p className="text-xs text-slate-500">
              {geoLoading ? 'Locating…' : 'Bangalore safety map'}
            </p>
          </div>
          <button
            type="button"
            onClick={refresh}
            className="rounded-lg px-3 py-2 text-sm text-accent-light hover:bg-navy-800"
          >
            ↻
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-lg flex-1 px-4 pb-4">
        <div className="mt-3 h-[42vh] min-h-[240px]">
          <SafetyMap lat={lat} lng={lng} zones={zones} className="h-full shadow-card" />
        </div>

        <div className="mt-3">
          <RiskWidget
            score={risk.score}
            label={`AI Analysis: ${risk.label}`}
            summary={risk.summary}
          />
        </div>

        <div className="mt-6 flex flex-col items-center">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">
            Emergency
          </p>
          <SOSButton onClick={sos.start} />
          <p className="mt-2 max-w-[220px] text-center text-xs text-slate-500">
            5-second countdown · WhatsApp alert to trusted contact
          </p>
        </div>
      </main>

      <SOSCountdown
        active={sos.active}
        secondsLeft={sos.secondsLeft}
        totalSeconds={sos.totalSeconds}
        onCancel={sos.cancel}
      />
    </AppLayout>
  );
}
