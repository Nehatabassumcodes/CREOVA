const toneMap = {
  lavender: 'bg-creova-lavender-soft text-creova-purple border-creova-lavender/30',
  pink: 'bg-creova-pink-soft text-pink-700 border-creova-pink/40',
  blue: 'bg-creova-blue-soft text-sky-700 border-creova-blue/50',
  peach: 'bg-creova-peach-soft text-amber-800 border-creova-peach/40',
  neutral: 'bg-white/80 text-creova-muted border-creova-border',
};

export function Badge({ children, tone = 'lavender', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${toneMap[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
