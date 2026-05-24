export default function Select({ label, options = [], error, className = '', ...props }) {
  return (
    <label className="block w-full">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-slate-300">
          {label}
        </span>
      )}
      <select
        className={`w-full rounded-xl border border-slate-600 bg-navy-900 px-4 py-3 text-slate-100 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
      {error && <span className="mt-1 text-sm text-red-400">{error}</span>}
    </label>
  );
}
