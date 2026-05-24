export default function SOSButton({ onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Trigger SOS emergency alert"
      className={[
        'flex h-[72px] w-[72px] items-center justify-center rounded-full',
        'bg-gradient-to-br from-red-500 to-red-700 text-white font-bold text-sm',
        'shadow-[0_0_32px_rgba(239,68,68,0.55)] ring-4 ring-red-500/30',
        'transition active:scale-95 hover:from-red-400 hover:to-red-600',
        className,
      ].join(' ')}
    >
      SOS
    </button>
  );
}
