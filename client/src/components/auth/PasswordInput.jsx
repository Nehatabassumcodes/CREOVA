import { forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export const PasswordInput = forwardRef(function PasswordInput(
  { label, error, className = '', ...props },
  ref
) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block text-sm font-semibold text-creova-ink">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          type={visible ? 'text' : 'password'}
          className={`w-full rounded-2xl bg-white/80 border px-4 py-3 pr-11 text-sm text-creova-ink placeholder:text-creova-muted/70 outline-none transition-all focus:bg-white focus:border-creova-lavender focus:ring-4 focus:ring-creova-lavender/20 ${
            error ? 'border-rose-400' : 'border-creova-border'
          } ${className}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-creova-muted hover:text-creova-purple transition-colors"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {error && <p className="text-xs font-medium text-rose-500">{error}</p>}
    </div>
  );
});

export function PasswordStrength({ password = '' }) {
  if (!password) return null;

  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['bg-rose-400', 'bg-amber-400', 'bg-sky-400', 'bg-emerald-400'];

  return (
    <div className="space-y-1">
      <div className="grid grid-cols-4 gap-1.5">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-all ${
              idx < score ? colors[score - 1] : 'bg-creova-lavender-soft'
            }`}
          />
        ))}
      </div>
      <p className="text-[11px] font-semibold text-creova-muted">
        Strength: <span className="text-creova-ink">{labels[Math.max(score - 1, 0)]}</span>
      </p>
    </div>
  );
}
