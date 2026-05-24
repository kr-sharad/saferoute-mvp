export default function Input({ label, error, className = '', ...props }) {
  return (
    <label className="block w-full">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-slate-300">
          {label}
        </span>
      )}
      <input
        className={`w-full rounded-xl border border-slate-600 bg-navy-900 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 ${className}`}
        {...props}
      />
      {error && <span className="mt-1 text-sm text-red-400">{error}</span>}
    </label>
  );
}
