import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function Splash() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 px-6 py-12">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-accent/20 text-4xl shadow-glow">
            🛡️
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Safe<span className="text-accent-light">Route</span>
          </h1>
          <p className="mt-3 text-slate-400">
            Community-powered safety navigation for women. Map risk zones, report
            incidents, and reach help fast.
          </p>
        </div>

        <ul className="mb-10 space-y-3 text-sm text-slate-300">
          {[
            'Live safety heatmap',
            'One-tap SOS via WhatsApp',
            'Journey mode with auto-alert',
            'Trusted emergency contacts',
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="text-green-400">✓</span> {item}
            </li>
          ))}
        </ul>

        <Link to="/login">
          <Button fullWidth size="lg">
            Get Started
          </Button>
        </Link>
        <Link to="/login" className="mt-3 block text-center text-sm text-slate-500">
          Already have an account? Sign in
        </Link>
      </div>
      <p className="text-center text-xs text-slate-600">
        College MVP demo · Not a substitute for emergency services
      </p>
    </div>
  );
}
