export function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="h-10 w-10 rounded-full border-4 border-creova-lavender-soft border-t-creova-purple animate-spin" />
      <p className="text-sm font-medium text-creova-muted">{label}</p>
    </div>
  );
}
