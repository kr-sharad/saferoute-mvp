export default function Card({ children, className = '', padding = 'p-4' }) {
  return (
    <div
      className={`rounded-2xl bg-navy-800/90 border border-slate-700/60 shadow-card backdrop-blur-sm ${padding} ${className}`}
    >
      {children}
    </div>
  );
}
