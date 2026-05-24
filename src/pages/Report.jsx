import { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import { INCIDENT_TYPES } from '../utils/demoData';
import { createIncident } from '../services/firebase';
import { useAuth } from '../context/AuthContext';
import { useGeolocation } from '../hooks/useGeolocation';
import { useIncidentsContext } from '../context/IncidentsContext';

export default function Report() {
  const { user } = useAuth();
  const { lat, lng } = useGeolocation();
  const { prependIncident } = useIncidentsContext();

  const [location, setLocation] = useState('');
  const [type, setType] = useState(INCIDENT_TYPES[0]);
  const [description, setDescription] = useState('');
  const [datetime, setDatetime] = useState(
    () => new Date().toISOString().slice(0, 16)
  );
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const payload = {
      location,
      lat,
      lng,
      type,
      description,
      timestamp: new Date(datetime).toISOString(),
    };

    try {
      const saved = await createIncident(user?.uid || 'anonymous', payload);
      prependIncident(saved);
      setStatus({ type: 'success', message: 'Report submitted. Thank you for helping the community.' });
      setLocation('');
      setDescription('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to submit report.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <header className="border-b border-slate-800 px-4 py-4">
        <h1 className="text-xl font-bold text-white">Report Incident</h1>
        <p className="text-sm text-slate-400">Help others stay safe — reports update the heatmap</p>
      </header>

      <main className="mx-auto max-w-lg px-4 py-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Location name"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. MG Road Metro exit"
            required
          />
          <Select
            label="Incident type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            options={INCIDENT_TYPES}
          />
          <label className="block w-full">
            <span className="mb-1.5 block text-sm font-medium text-slate-300">
              Description
            </span>
            <textarea
              className="w-full min-h-[120px] rounded-xl border border-slate-600 bg-navy-900 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What happened? Include time context if helpful."
              required
            />
          </label>
          <Input
            label="Date & time"
            type="datetime-local"
            value={datetime}
            onChange={(e) => setDatetime(e.target.value)}
            required
          />

          {status && (
            <Card
              className={
                status.type === 'success'
                  ? '!border-green-500/40 bg-green-500/10'
                  : '!border-red-500/40 bg-red-500/10'
              }
            >
              <p
                className={
                  status.type === 'success' ? 'text-green-200 text-sm' : 'text-red-200 text-sm'
                }
              >
                {status.message}
              </p>
            </Card>
          )}

          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Submitting…' : 'Submit Report'}
          </Button>
        </form>
      </main>
    </AppLayout>
  );
}
