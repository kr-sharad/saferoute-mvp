export function formatDateTime(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function severityFromType(type) {
  const high = ['Assault', 'Harassment'];
  const med = ['Theft', 'Suspicious Activity'];
  if (high.includes(type)) return { label: 'High', variant: 'danger' };
  if (med.includes(type)) return { label: 'Medium', variant: 'warning' };
  return { label: 'Low', variant: 'safe' };
}
