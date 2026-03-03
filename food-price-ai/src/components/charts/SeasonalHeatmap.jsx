const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// Interpolate from light blue (#EFF6FF) → dark blue (#1D4ED8)
function getBlueColor(value, min, max) {
  const t = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const r = Math.round(239 + (29  - 239) * t);
  const g = Math.round(246 + (78  - 246) * t);
  const b = Math.round(255 + (216 - 255) * t);
  return `rgb(${r},${g},${b})`;
}

// Text is white when background is dark enough
function getTextColor(value, min, max) {
  const t = (value - min) / (max - min);
  return t > 0.55 ? '#ffffff' : '#374151';
}

export default function SeasonalHeatmap({ data }) {
  const allValues = data.flatMap((row) => row.values.filter((v) => v !== null));
  const min = Math.min(...allValues);
  const max = Math.max(...allValues);

  return (
    <div>
      {/* Month header row */}
      <div className="grid gap-1 mb-1" style={{ gridTemplateColumns: '44px repeat(12, 1fr)' }}>
        <div />
        {MONTHS.map((m) => (
          <div key={m} className="text-[10px] font-semibold text-text-muted text-center">
            {m}
          </div>
        ))}
      </div>

      {/* Data rows */}
      {data.map((row) => (
        <div
          key={row.year}
          className="grid gap-1 mb-1"
          style={{ gridTemplateColumns: '44px repeat(12, 1fr)' }}
        >
          {/* Year label */}
          <div className="text-xs font-semibold text-text-secondary flex items-center justify-end pr-2">
            {row.year}
          </div>

          {/* Month cells */}
          {row.values.map((value, ci) => {
            const isFuture = value === null;
            return (
              <div
                key={ci}
                title={isFuture ? 'Data pending' : `₦${value?.toLocaleString()}`}
                className={`h-9 rounded-sm flex items-center justify-center text-[10px] font-medium transition-opacity ${
                  isFuture
                    ? 'border border-dashed border-border-default bg-gray-50'
                    : ''
                }`}
                style={
                  !isFuture
                    ? {
                        backgroundColor: getBlueColor(value, min, max),
                        color: getTextColor(value, min, max),
                      }
                    : {}
                }
              >
                {!isFuture && (
                  <span className="leading-none">
                    {(value / 1000).toFixed(1)}k
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}

      {/* Color scale legend */}
      <div className="flex items-center gap-2 mt-3">
        <span className="text-[10px] text-text-muted">Low</span>
        <div
          className="flex-1 h-2 rounded-full"
          style={{ background: 'linear-gradient(to right, #EFF6FF, #1D4ED8)' }}
        />
        <span className="text-[10px] text-text-muted">High</span>
      </div>
    </div>
  );
}
