import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Check,
  Clipboard,
  Database,
  Info,
  Target,
  TrendingDown,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import {
  errorMetricsRows,
  residualHistogramData,
  rmseBenchmarkData,
  rmseInsight,
  synthesisChecklist,
  topValidationMetrics,
  validationMeta,
} from '../../data/modelPerformanceData';

function ResidualTick({ x, y, payload }) {
  const isCenter = payload.value === '0.0';
  const label = isCenter ? '0.0 (Perfect Prediction)' : payload.value;

  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={12}
        textAnchor="middle"
        fontSize={11}
        fill={isCenter ? '#10B981' : '#6B7280'}
        fontWeight={isCenter ? 600 : 500}
      >
        {label}
      </text>
    </g>
  );
}

function ResidualTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-border-default bg-white px-3 py-2 shadow-sm">
      <p className="text-xs font-semibold text-text-primary">{label}</p>
      <p className="mt-1 text-xs text-text-secondary">Frequency: {payload[0].value}</p>
    </div>
  );
}

function RMSETooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-border-default bg-white px-3 py-2 shadow-sm">
      <p className="text-xs font-semibold text-text-primary">{label}</p>
      <p className="mt-1 text-xs text-text-secondary">RMSE: {payload[0].value}</p>
    </div>
  );
}

export default function ModelPerformancePage() {
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge outlined variant="blue" className="px-3 py-1.5 text-[11px] font-semibold tracking-wide">
          {validationMeta.suiteLabel}
        </Badge>
        <Badge variant="grey" className="px-3 py-1.5 text-[11px] font-medium">
          <Database size={12} />
          {validationMeta.trainingTag}
        </Badge>
      </div>

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Technical Validation &amp; Benchmarking</h1>
          <p className="mt-2 max-w-3xl text-sm text-text-secondary leading-relaxed">
            Comparative analysis of forecasting architectures across error metrics, residual
            stability, and generalization behavior. Last updated:{' '}
            <strong className="text-text-primary">{validationMeta.lastUpdated}</strong>.
          </p>
        </div>

        <Button icon={Clipboard} variant="primary">
          Export Technical Report
        </Button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card>
          <div className="flex items-start justify-between">
            <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
              {topValidationMetrics.bestModel.title}
            </p>
            <div className="rounded-lg bg-primary-light p-2">
              <Trophy size={16} className="text-primary" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-primary">
            {topValidationMetrics.bestModel.value}
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-success">
            <Check size={13} />
            {topValidationMetrics.bestModel.status}
          </p>
        </Card>

        <Card>
          <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
            {topValidationMetrics.minMape.title}
          </p>
          <p className="mt-3 text-3xl font-bold text-text-primary">{topValidationMetrics.minMape.value}</p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-success">
            <TrendingDown size={13} />
            {topValidationMetrics.minMape.delta}
            {' \u2198'}
          </p>
          <p className="mt-1 text-xs text-text-muted">{topValidationMetrics.minMape.context}</p>
        </Card>

        <Card>
          <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
            {topValidationMetrics.rmseGain.title}
          </p>
          <p className="mt-3 text-3xl font-bold text-text-primary">{topValidationMetrics.rmseGain.value}</p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-success">
            <TrendingUp size={13} />
            {topValidationMetrics.rmseGain.delta}
            {' \u2197'}
          </p>
          <p className="mt-1 text-xs text-text-muted">{topValidationMetrics.rmseGain.context}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_350px]">
        <div className="space-y-6">
          <Card>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-text-primary">Error Metrics Comparison Table</h3>
              <Badge variant="grey" outlined>
                {validationMeta.datasetLabel}
              </Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-border-default text-left text-xs uppercase tracking-wide text-text-muted">
                    <th className="px-2 py-2 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        Model Architecture
                        <Info size={12} className="text-text-muted" title="Model family identifier" />
                      </span>
                    </th>
                    <th className="px-2 py-2 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        RMSE
                        <Info size={12} className="text-text-muted" title="Root Mean Squared Error" />
                      </span>
                    </th>
                    <th className="px-2 py-2 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        MAE
                        <Info size={12} className="text-text-muted" title="Mean Absolute Error" />
                      </span>
                    </th>
                    <th className="px-2 py-2 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        MAPE
                        <Info size={12} className="text-text-muted" title="Mean Absolute Percentage Error" />
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {errorMetricsRows.map((row) => (
                    <tr
                      key={row.model}
                      className={`border-b border-border-default last:border-b-0 ${
                        row.highlight ? 'bg-primary-light/40' : ''
                      }`}
                    >
                      <td className="px-2 py-3 font-medium text-text-primary">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: row.dotColor }}
                          />
                          {row.model}
                        </span>
                      </td>
                      <td
                        className={`px-2 py-3 ${
                          row.highlight
                            ? 'font-semibold text-primary underline underline-offset-2 decoration-primary'
                            : 'text-text-secondary'
                        }`}
                      >
                        {row.rmse}
                      </td>
                      <td
                        className={`px-2 py-3 ${
                          row.highlight
                            ? 'font-semibold text-primary underline underline-offset-2 decoration-primary'
                            : 'text-text-secondary'
                        }`}
                      >
                        {row.mae}
                      </td>
                      <td
                        className={`px-2 py-3 ${
                          row.highlight
                            ? 'font-semibold text-primary underline underline-offset-2 decoration-primary'
                            : 'text-text-secondary'
                        }`}
                      >
                        {row.mape}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-semibold text-text-primary">Residual Analysis</h3>
            <p className="mt-0.5 text-sm text-text-secondary">
              Distribution of forecast errors (True - Predicted)
            </p>

            <div className="mt-4 flex items-center gap-6 border-b border-border-default">
              <button
                type="button"
                className="border-b-2 border-primary pb-2 text-sm font-semibold text-primary"
              >
                Distribution
              </button>
              <button type="button" className="pb-2 text-sm font-medium text-text-secondary">
                Time Series
              </button>
            </div>

            <div className="mt-4 h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={residualHistogramData} margin={{ top: 6, right: 10, left: 8, bottom: 28 }}>
                  <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="bucket"
                    tick={<ResidualTick />}
                    interval={0}
                    tickLine={false}
                    axisLine={false}
                    height={56}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<ResidualTooltip />} cursor={{ fill: '#EFF6FF' }} />
                  <Bar dataKey="count" fill="#BFDBFE" radius={[6, 6, 0, 0]} barSize={34} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="text-base font-semibold text-text-primary">RMSE Benchmarking</h3>

            <div className="mt-4 h-[210px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={rmseBenchmarkData}
                  layout="vertical"
                  margin={{ top: 8, right: 24, left: 4, bottom: 4 }}
                >
                  <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="model"
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                    tickLine={false}
                    axisLine={false}
                    width={60}
                  />
                  <Tooltip content={<RMSETooltip />} cursor={{ fill: '#EFF6FF' }} />
                  <Bar dataKey="rmse" radius={[0, 8, 8, 0]} barSize={18}>
                    {rmseBenchmarkData.map((entry) => (
                      <Cell key={entry.model} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <div className="rounded-xl border border-border-default bg-primary-light/35 p-4">
            <p className="border-l-4 border-primary pl-3 text-sm text-text-secondary leading-relaxed">
              {rmseInsight}
            </p>
          </div>

          <Card>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary-light p-2">
                <Target size={16} className="text-primary" />
              </div>
              <h3 className="text-base font-semibold text-text-primary">Model Synthesis</h3>
            </div>

            <blockquote className="mt-4 rounded-lg bg-bg-page px-4 py-3 text-sm italic text-text-secondary leading-relaxed">
              &quot;A coupled <strong className="text-text-primary">SARIMA</strong> trend engine with a
              sequence-aware <strong className="text-text-primary">LSTM</strong> layer improves
              forecast precision during volatility transitions.&quot;
            </blockquote>

            <ul className="mt-4 space-y-2">
              {synthesisChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                  <Check size={14} className="mt-0.5 flex-shrink-0 text-success" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-default pt-4 text-xs">
        <p className="font-semibold text-success">
          Validation ID: {validationMeta.validationId} &middot; Confidence Score:{' '}
          {validationMeta.confidenceScore}
        </p>

        <nav aria-label="Model performance resources" className="flex items-center gap-2 text-text-muted">
          <Link to="/about" className="transition-colors hover:text-text-secondary">
            Documentation
          </Link>
          <span aria-hidden="true">&middot;</span>
          <Link to="/data-insights" className="transition-colors hover:text-text-secondary">
            API Reference
          </Link>
          <span aria-hidden="true">&middot;</span>
          <Link to="/model-performance" className="transition-colors hover:text-text-secondary">
            Model Registry
          </Link>
        </nav>
      </div>
    </>
  );
}
