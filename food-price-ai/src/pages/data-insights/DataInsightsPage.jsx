import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
  BarChart, Bar, Cell,
} from 'recharts';
import { Info, Activity, Target, Lightbulb } from 'lucide-react';

import Card from '../../components/ui/Card';
import InsightCard from '../../components/ui/InsightCard';
import FilterDropdown from '../../components/ui/FilterDropdown';
import SeasonalHeatmap from '../../components/charts/SeasonalHeatmap';

import {
  commodityOptions, regionOptions, timelineOptions,
  historicalTrendData, TREND_AVG_REFERENCE,
  heatmapData, volatilityData,
} from '../../data/dataInsightsData';

// ── Trend chart tooltip ───────────────────────────────────────────────────────
function TrendTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border-default bg-white px-3 py-2 shadow-md text-xs">
      <p className="font-semibold text-text-primary mb-1">{label}</p>
      {payload.map((e) =>
        e.value != null ? (
          <p key={e.dataKey} style={{ color: e.color }}>
            {e.name}: ₦{Number(e.value).toLocaleString()}
          </p>
        ) : null,
      )}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function DataInsightsPage() {
  const [commodity, setCommodity] = useState('rice-long');
  const [region, setRegion]       = useState('north-central');
  const [timeline, setTimeline]   = useState('2022-2024');

  return (
    <>
      {/* ── Filter Bar ────────────────────────────────────────────────────── */}
      <div className="mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <FilterDropdown
            label="Commodity"
            options={commodityOptions}
            value={commodity}
            onChange={setCommodity}
          />
          <FilterDropdown
            label="Region"
            options={regionOptions}
            value={region}
            onChange={setRegion}
          />
          <FilterDropdown
            label="Timeline"
            options={timelineOptions}
            value={timeline}
            onChange={setTimeline}
          />
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-text-muted">
          <Info size={12} className="flex-shrink-0" />
          <span>
            Displaying SARIMA-LSTM hybrid model outputs. Data sourced from NBS and FAO
            market surveys. Predictions beyond current date are model projections only.
          </span>
        </div>
      </div>

      {/* ── Main Grid ─────────────────────────────────────────────────────── */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-[1fr_320px]">

        {/* ── Left Column ───────────────────────────────────────────────── */}
        <div className="flex flex-col gap-6">

          {/* Historical Trend Analysis */}
          <Card>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Historical Trend Analysis
                </h3>
                <p className="text-sm text-text-secondary mt-0.5">
                  Average wholesale price index (₦/kg)
                </p>
              </div>
              {/* Legend */}
              <div className="flex items-center gap-4 text-xs text-text-secondary flex-shrink-0">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 rounded bg-[#2563EB]" />
                  Actual
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 rounded bg-[#9CA3AF]" />
                  MA(12)
                </span>
              </div>
            </div>

            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={historicalTrendData}
                  margin={{ top: 6, right: 16, left: 10, bottom: 6 }}
                >
                  <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 10, fill: '#6B7280' }}
                    tickLine={false}
                    axisLine={false}
                    interval={3}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#6B7280' }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `₦${v}`}
                    domain={[800, 1120]}
                  />
                  <Tooltip content={<TrendTooltip />} />

                  {/* Horizontal average reference line */}
                  <ReferenceLine
                    y={TREND_AVG_REFERENCE}
                    stroke="#CBD5E1"
                    strokeDasharray="4 4"
                    label={{ value: 'Avg', position: 'right', fill: '#94A3B8', fontSize: 10 }}
                  />

                  <Line
                    type="monotone" dataKey="actual" name="Actual"
                    stroke="#2563EB" strokeWidth={2} dot={false} activeDot={{ r: 3 }}
                  />
                  <Line
                    type="monotone" dataKey="ma12" name="MA(12)"
                    stroke="#9CA3AF" strokeWidth={1.5} dot={false}
                    strokeDasharray="3 3" connectNulls={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Seasonal Heatmap */}
          <Card>
            <div className="mb-4">
              <h3 className="text-base font-semibold text-text-primary">
                Seasonal Heatmap
              </h3>
              <p className="text-sm text-text-secondary mt-0.5">
                Price intensity across months vs. years
              </p>
            </div>
            <SeasonalHeatmap data={heatmapData} />
          </Card>
        </div>

        {/* ── Right Column ──────────────────────────────────────────────── */}
        <div className="flex flex-col gap-6">

          {/* Monthly Price Volatility */}
          <Card>
            <h3 className="text-base font-semibold text-text-primary">
              Monthly Price Volatility
            </h3>
            <p className="text-sm text-text-secondary mt-0.5 mb-4">
              Standard deviation of prices per month
            </p>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={volatilityData}
                  margin={{ top: 4, right: 8, left: -20, bottom: 4 }}
                >
                  <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 10, fill: '#6B7280' }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#6B7280' }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: '#EFF6FF' }}
                    formatter={(v) => [`${v.toFixed(1)} ₦`, 'Std Dev']}
                  />
                  <Bar dataKey="stdDev" radius={[4, 4, 0, 0]}>
                    {volatilityData.map((entry, i) => (
                      <Cell
                        key={`${entry.month}-${i}`}
                        fill={entry.stdDev >= 25 ? '#93C5FD' : '#BFDBFE'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Key Insights */}
          <div className="flex flex-col gap-3">
            <InsightCard
              icon={Activity}
              title="Seasonal Volatility"
              accentColor="#2563EB"
            >
              Q3 (Jul–Sep) consistently shows the highest price fluctuations, with standard
              deviations up to <strong className="text-text-primary">29.5 ₦/kg</strong>.
              This aligns with pre-harvest demand cycles.
            </InsightCard>

            <InsightCard
              icon={Target}
              title="Model Efficiency"
              accentColor="#10B981"
            >
              The hybrid SARIMA-LSTM model reduces forecasting error by{' '}
              <strong className="text-text-primary">38.4%</strong> compared to standalone
              SARIMA, achieving an MAPE of 1.2% on validation data.
            </InsightCard>

            <InsightCard
              icon={Lightbulb}
              title="Strategic Advice"
              accentColor="#F59E0B"
              highlighted
            >
              Consider bulk procurement before the projected{' '}
              <strong className="text-text-primary">December price spike</strong>. Historical
              patterns and model outputs both indicate a 15–20% price surge in the final quarter.
            </InsightCard>
          </div>

        </div>
      </div>
    </>
  );
}
