const variants = {
  primary: 'bg-accent hover:bg-accent-light text-white shadow-glow',
  danger: 'bg-red-600 hover:bg-red-500 text-white',
  ghost: 'bg-transparent hover:bg-navy-800 text-slate-300 border border-slate-600',
  outline: 'bg-navy-800 hover:bg-navy-900 text-accent border border-accent/40',
};

const sizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-3 text-base',
  lg: 'px-6 py-4 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  fullWidth,
  ...props
}) {
  return (
    <button
      type="button"
      className={[
        'inline-flex items-center justify-center font-semibold rounded-xl transition active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
