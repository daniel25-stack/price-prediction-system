import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from './Card';

export default function MetricCard({
  label,
  value,
  unit,
  change,
  changeDirection,
  changeTone = 'auto',
  icon: Icon,
}) {
  const isUp = changeDirection === 'up';
  const changeClass =
    changeTone === 'success'
      ? 'text-success'
      : changeTone === 'danger'
      ? 'text-danger'
      : isUp
      ? 'text-danger'
      : 'text-success';

  return (
    <Card>
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-text-secondary uppercase tracking-wide">{label}</p>
        {Icon && (
          <div className="w-9 h-9 rounded-lg bg-primary-light flex items-center justify-center flex-shrink-0">
            <Icon size={18} className="text-primary" />
          </div>
        )}
      </div>

      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-bold text-text-primary">{value}</span>
        {unit && <span className="text-sm text-text-secondary">{unit}</span>}
      </div>

      {change && (
        <div className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${changeClass}`}>
          {isUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          <span>{change}</span>
        </div>
      )}
    </Card>
  );
}
