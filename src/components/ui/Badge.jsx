const styles = {
  danger: 'bg-red-500/20 text-red-300 border-red-500/40',
  warning: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  safe: 'bg-green-500/20 text-green-300 border-green-500/40',
  accent: 'bg-accent/20 text-accent-light border-accent/40',
  muted: 'bg-slate-700/50 text-slate-300 border-slate-600',
};

export default function Badge({ children, variant = 'muted', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
