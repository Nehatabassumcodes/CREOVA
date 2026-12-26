import { Link } from 'react-router-dom';

export function CreovaLogo({ compact = false, showTagline = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group select-none">
      <div className="relative h-10 w-10 flex items-center justify-center rounded-2xl bg-gradient-to-br from-creova-lavender via-creova-purple to-creova-pink shadow-glow transition-transform duration-300 group-hover:scale-105">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="13" height="16" rx="4" fill="white" fillOpacity="0.95" transform="rotate(-8 10.5 12)" />
          <rect x="8" y="5" width="12" height="14" rx="3.5" fill="#EDE9FE" fillOpacity="0.9" transform="rotate(6 14 12)" />
          <circle cx="14" cy="10" r="2.2" fill="#8B5CF6" />
          <path d="M10.5 15.5c1-1.3 5.5-1.3 6.5 0" stroke="#8B5CF6" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight text-creova-ink">CREOVA</span>
          </div>
          {showTagline && (
            <span className="text-[11px] font-medium text-creova-muted">
              Create. Express. Stand Out.
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
