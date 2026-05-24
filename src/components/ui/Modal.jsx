export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="w-full max-w-sm rounded-2xl bg-navy-800 border border-slate-600 shadow-card p-6 animate-in">
        {title && (
          <h2 id="modal-title" className="text-xl font-bold text-white mb-4 text-center">
            {title}
          </h2>
        )}
        {children}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="mt-4 w-full py-2 text-sm text-slate-400 hover:text-white"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}
