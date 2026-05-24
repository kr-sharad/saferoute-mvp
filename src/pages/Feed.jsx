import AppLayout from '../components/layout/AppLayout';
import IncidentCard from '../components/feed/IncidentCard';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import { useIncidentsContext } from '../context/IncidentsContext';

export default function Feed() {
  const { incidents, loading, error, reload } = useIncidentsContext();

  return (
    <AppLayout>
      <header className="sticky top-0 z-10 border-b border-slate-800 bg-navy-950/95 px-4 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">Recent Incidents</h1>
            <p className="text-sm text-slate-400">Community reports near you</p>
          </div>
          <Button variant="ghost" size="sm" onClick={reload}>
            Refresh
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 py-4">
        {loading && (
          <div className="flex justify-center py-16">
            <Spinner />
          </div>
        )}

        {!loading && error && (
          <p className="mb-4 text-sm text-amber-400">Showing demo data — {error}</p>
        )}

        {!loading && incidents.length === 0 && (
          <EmptyState
            title="No incidents yet"
            message="Reports from the community will appear here."
          />
        )}

        {!loading &&
          incidents.map((inc) => <IncidentCard key={inc.id} incident={inc} />)}
      </main>
    </AppLayout>
  );
}
