import { useState, useEffect, useRef, useCallback } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SOSCountdown from '../components/sos/SOSCountdown';
import { useAuth } from '../context/AuthContext';
import { useGeolocation } from '../hooks/useGeolocation';
import { useContacts } from '../hooks/useContacts';
import { useSOS } from '../hooks/useSOS';

const PRESETS = [
  { label: '15 min', minutes: 15 },
  { label: '30 min', minutes: 30 },
  { label: '45 min', minutes: 45 },
];

export default function Journey() {
  const { profile } = useAuth();
  const { lat, lng } = useGeolocation();
  const { contacts } = useContacts();

  const [minutes, setMinutes] = useState(15);
  const [active, setActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const intervalRef = useRef(null);

  const userName = profile?.name || profile?.displayName || 'SafeRoute user';
  const sos = useSOS({ userName, lat, lng, contacts });

  const totalSeconds = minutes * 60;

  const clearJourneyTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
  }, []);

  const startJourney = () => {
    clearJourneyTimer();
    setActive(true);
    setSecondsLeft(totalSeconds);

    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearJourneyTimer();
          setActive(false);
          sos.start();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  const stopSafe = () => {
    clearJourneyTimer();
    setActive(false);
    setSecondsLeft(0);
  };

  useEffect(() => () => clearJourneyTimer(), [clearJourneyTimer]);

  const progress = active ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <AppLayout>
      <header className="border-b border-slate-800 px-4 py-4">
        <h1 className="text-xl font-bold text-white">Journey Mode</h1>
        <p className="text-sm text-slate-400">
          Timer runs while you travel — SOS triggers if you don&apos;t check in
        </p>
      </header>

      <main className="mx-auto max-w-lg px-4 py-6">
        {!active && (
          <Card className="mb-6">
            <p className="text-sm text-slate-300 mb-4">Expected journey duration</p>
            <div className="flex gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.minutes}
                  type="button"
                  onClick={() => setMinutes(p.minutes)}
                  className={`flex-1 rounded-xl py-3 text-sm font-semibold transition ${
                    minutes === p.minutes
                      ? 'bg-accent text-white'
                      : 'bg-navy-900 text-slate-400 hover:bg-navy-950'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <Button fullWidth className="mt-6" size="lg" onClick={startJourney}>
              Start Journey
            </Button>
          </Card>
        )}

        {active && (
          <Card className="text-center">
            <p className="text-sm uppercase tracking-wider text-accent-light">Journey in progress</p>
            <p className="mt-4 text-5xl font-bold tabular-nums text-white">
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </p>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-navy-900">
              <div
                className="h-full bg-accent transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-4 text-sm text-slate-400">
              Tap &quot;I&apos;m Safe&quot; when you arrive. If the timer ends, SOS starts automatically.
            </p>
            <Button
              variant="primary"
              fullWidth
              size="lg"
              className="mt-6 !bg-green-600 hover:!bg-green-500"
              onClick={stopSafe}
            >
              I&apos;m Safe ✓
            </Button>
          </Card>
        )}

        <Card className="mt-6 !bg-navy-900/50">
          <h3 className="font-semibold text-white">How it works</h3>
          <ol className="mt-2 list-decimal list-inside space-y-1 text-sm text-slate-400">
            <li>Set how long your trip should take.</li>
            <li>We count down while you travel.</li>
            <li>Mark safe when you arrive — or SOS fires at zero.</li>
          </ol>
        </Card>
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
