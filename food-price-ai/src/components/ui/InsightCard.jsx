export default function InsightCard({
  icon: Icon,
  title,
  children,
  accentColor = '#2563EB',
  highlighted = false,
}) {
  return (
    <div
      className={[
        'rounded-xl border border-border-default shadow-sm p-5 pl-4 flex gap-4',
        'border-l-4',
        highlighted ? 'bg-primary-light/50' : 'bg-white',
      ].join(' ')}
      style={{ borderLeftColor: accentColor }}
    >
      {Icon && (
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ backgroundColor: `${accentColor}18` }}
        >
          <Icon size={18} style={{ color: accentColor }} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        {title && (
          <p className="text-sm font-semibold text-text-primary mb-1">{title}</p>
        )}
        <div className="text-sm text-text-secondary leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
