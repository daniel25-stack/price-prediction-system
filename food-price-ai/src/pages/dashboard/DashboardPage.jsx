import { Lightbulb, Monitor, Target, TrendingUp } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import InsightCard from '../../components/ui/InsightCard';
import Card from '../../components/ui/Card';
import MetricCard from '../../components/ui/MetricCard';
import {
  dashboardMetrics,
  priceTrendData,
  seasonalityHeatmapData,
  trainingLossData,
} from '../../data/dashboardData';

function formatNaira(value) {
  return `\u20A6${Number(value).toFixed(2)}`;
}

const topMetrics = [
  {
    label: 'Current Avg Price (Rice)',
    value: formatNaira(dashboardMetrics.currentPrice.value),
    unit: dashboardMetrics.currentPrice.unit,
    change: `${dashboardMetrics.currentPrice.change} ${dashboardMetrics.currentPrice.period}`,
    changeDirection: 'up',
    changeTone: 'success',
    icon: Monitor,
  },
  {
    label: 'Predicted Next Month',
    value: formatNaira(dashboardMetrics.predictedPrice.value),
    unit: dashboardMetrics.predictedPrice.unit,
    change: `${dashboardMetrics.predictedPrice.label} ${dashboardMetrics.predictedPrice.change}`,
    changeDirection: 'up',
    changeTone: 'success',
    icon: TrendingUp,
  },
  {
    label: 'Overall Model Accuracy',
    value: dashboardMetrics.modelAccuracy.value,
    unit: dashboardMetrics.modelAccuracy.label,
    change: `${dashboardMetrics.modelAccuracy.change} ${dashboardMetrics.modelAccuracy.note}`,
    changeDirection: 'up',
    changeTone: 'success',
    icon: Target,
  },
];

const modelPerformanceRows = [
  { metric: 'RMSE', sarima: '42.15', lstm: '18.42' },
  { metric: 'MAE', sarima: '31.08', lstm: '12.55' },
  { metric: 'MAPE', sarima: '4.8%', lstm: '1.2%' },
];

const GREEN = [34, 197, 94];
const YELLOW = [250, 204, 21];
const RED = [239, 68, 68];
const HEATMAP_MIN = 30;
const HEATMAP_MAX = 85;
const LSTM_UPPER = '\u20A6945.10';
const LSTM_LOWER = '\u20A6895.80';

function interpolateColor(start, end, t) {
  const r = Math.round(start[0] + (end[0] - start[0]) * t);
  const g = Math.round(start[1] + (end[1] - start[1]) * t);
  const b = Math.round(start[2] + (end[2] - start[2]) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

function getSeasonalityColor(value) {
  const normalized = (value - HEATMAP_MIN) / (HEATMAP_MAX - HEATMAP_MIN);
  const safe = Math.min(1, Math.max(0, normalized));
  if (safe <= 0.5) {
    return interpolateColor(GREEN, YELLOW, safe / 0.5);
  }
  return interpolateColor(YELLOW, RED, (safe - 0.5) / 0.5);
}

function PriceTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-border-default bg-white px-3 py-2 shadow-sm">
      <p className="text-xs font-semibold text-text-primary">{label}</p>
      <div className="mt-1 space-y-0.5">
        {payload.map((entry) => (
          <p key={entry.dataKey} className="text-xs" style={{ color: entry.color }}>
            {entry.name}:{' '}
            {typeof entry.value === 'number' ? `\u20A6${entry.value.toFixed(2)}` : '-'}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <>
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-primary">Analytics Overview</h1>
        <p className="mt-2 text-text-secondary">
          AI-powered food price forecasting using time-series analysis (SARIMA &amp; LSTM
          models).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {topMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <Card className="relative mb-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-text-primary">Price Trend vs Model Forecast</h3>
            <p className="mt-0.5 text-sm text-text-secondary">
              Comparative analysis of LSTM and SARIMA methodologies
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-text-secondary">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
              Actual
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
              LSTM
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 border-t-2 border-dashed border-[#9CA3AF]" />
              SARIMA
            </span>
          </div>
        </div>

        <div className="relative h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceTrendData} margin={{ top: 6, right: 20, left: 10, bottom: 10 }}>
              <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
              <XAxis
                dataKey="month"
                height={58}
                tick={{ fontSize: 11, fill: '#6B7280' }}
                tickLine={false}
                axisLine={false}
                angle={-35}
                textAnchor="end"
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#6B7280' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `\u20A6${Number(value).toFixed(0)}`}
              />
              <Tooltip content={<PriceTooltip />} />

              <ReferenceLine
                x="Dec 2024"
                stroke="#94A3B8"
                strokeDasharray="4 4"
                label={{ value: 'Today', position: 'insideTopRight', fill: '#6B7280', fontSize: 12 }}
              />

              <Line
                type="monotone"
                dataKey="actual"
                name="Actual"
                stroke="#2563EB"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="lstm"
                name="LSTM"
                stroke="#10B981"
                strokeWidth={2}
                dot={false}
                connectNulls={false}
                activeDot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="sarima"
                name="SARIMA"
                stroke="#9CA3AF"
                strokeDasharray="5 5"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="pointer-events-none absolute right-6 top-8 rounded-lg border border-border-default bg-white/95 px-4 py-3 shadow-sm">
            <p className="text-[10px] font-semibold tracking-wider text-text-muted">
              CONFIDENCE INTERVAL (LSTM)
            </p>
            <div className="mt-2 text-xs font-medium">
              <p className="text-success">Upper: {LSTM_UPPER}</p>
              <p className="mt-1 text-danger">Lower: {LSTM_LOWER}</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <h3 className="text-base font-semibold text-text-primary">Model Performance Metrics</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-default text-left text-xs uppercase tracking-wide text-text-muted">
                  <th className="px-1 py-2 font-semibold">Metric</th>
                  <th className="px-1 py-2 font-semibold">SARIMA</th>
                  <th className="px-1 py-2 font-semibold">LSTM (Deep)</th>
                </tr>
              </thead>
              <tbody>
                {modelPerformanceRows.map((row) => (
                  <tr key={row.metric} className="border-b border-border-default last:border-b-0">
                    <td className="px-1 py-3 font-medium text-text-primary">{row.metric}</td>
                    <td className="px-1 py-3 text-text-secondary">{row.sarima}</td>
                    <td className="px-1 py-3 font-bold text-[#2563EB]">{row.lstm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-text-primary">Training Loss Curve</h3>
            <span className="inline-flex items-center rounded-full border border-success/30 bg-success/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-success">
              CONVERGED
            </span>
          </div>

          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trainingLossData} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
                <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="epoch"
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => Number(value).toFixed(2)}
                />
                <Tooltip
                  cursor={{ fill: '#EEF2FF' }}
                  formatter={(value) => Number(value).toFixed(3)}
                />
                <Bar dataKey="loss" radius={[6, 6, 0, 0]}>
                  {trainingLossData.map((entry, index) => (
                    <Cell
                      key={`${entry.epoch}-${index}`}
                      fill={index === trainingLossData.length - 1 ? '#2563EB' : '#BFDBFE'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="mb-6">
        <h3 className="text-base font-semibold text-text-primary">Market Seasonality Heatmap</h3>
        <div className="mt-4 overflow-x-auto">
          <div className="grid min-w-[540px] grid-cols-12 gap-2">
            {seasonalityHeatmapData.map((cell, idx) => (
              <div key={`${cell.month}-${idx}`} className="flex flex-col items-center gap-2">
                <div
                  className="h-10 w-full rounded-md"
                  style={{ backgroundColor: getSeasonalityColor(cell.value) }}
                  title={`Seasonality score: ${cell.value}`}
                />
                <span className="text-xs text-text-secondary">{cell.month}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <InsightCard icon={Lightbulb} title="AI Trend Observation" accentColor="#2563EB">
        Seasonal pressure typically peaks in <strong>June and August</strong>, where the model
        signals the strongest likelihood of price surges across staple commodities.
      </InsightCard>
    </>
  );
}
