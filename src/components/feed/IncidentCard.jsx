import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { formatDateTime, severityFromType } from '../../utils/format';

export default function IncidentCard({ incident }) {
  const sev = severityFromType(incident.type);

  return (
    <Card className="mb-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-white">{incident.type}</h3>
          <p className="text-sm text-accent-light/90">{incident.location}</p>
        </div>
        <Badge variant={sev.variant}>{sev.label}</Badge>
      </div>
      <p className="mt-2 text-sm text-slate-300 line-clamp-2">{incident.description}</p>
      <p className="mt-2 text-xs text-slate-500">{formatDateTime(incident.timestamp)}</p>
    </Card>
  );
}
