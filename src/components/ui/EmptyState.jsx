export default function EmptyState({ icon = '📭', title, message }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <span className="text-4xl mb-3" aria-hidden>
        {icon}
      </span>
      <h3 className="text-lg font-semibold text-slate-200">{title}</h3>
      {message && <p className="mt-2 text-sm text-slate-400 max-w-xs">{message}</p>}
    </div>
  );
}
