export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="glass-panel rounded-3xl p-10 text-center max-w-md mx-auto">
      {Icon && (
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-creova-lavender-soft text-creova-purple">
          <Icon className="h-7 w-7" />
        </div>
      )}
      <h3 className="text-lg font-bold text-creova-ink">{title}</h3>
      <p className="mt-1.5 text-sm text-creova-muted">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
