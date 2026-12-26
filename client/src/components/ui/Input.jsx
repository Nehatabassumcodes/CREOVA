import { forwardRef } from 'react';

export const Input = forwardRef(function Input(
  { label, error, className = '', ...props },
  ref
) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block text-sm font-semibold text-creova-ink">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`w-full rounded-2xl bg-white/80 border px-4 py-3 text-sm text-creova-ink placeholder:text-creova-muted/70 outline-none transition-all focus:bg-white focus:border-creova-lavender focus:ring-4 focus:ring-creova-lavender/20 ${
          error ? 'border-rose-400' : 'border-creova-border'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs font-medium text-rose-500">{error}</p>}
    </div>
  );
});
