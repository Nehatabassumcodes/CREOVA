export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary: 'btn-gradient',
    secondary:
      'bg-white/85 text-creova-ink border border-creova-border hover:bg-white shadow-soft hover:-translate-y-0.5',
    ghost:
      'bg-transparent text-creova-muted hover:text-creova-ink hover:bg-creova-lavender-soft/60',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs rounded-xl',
    md: 'px-5 py-2.5 text-sm rounded-2xl',
    lg: 'px-7 py-3.5 text-sm rounded-2xl',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
