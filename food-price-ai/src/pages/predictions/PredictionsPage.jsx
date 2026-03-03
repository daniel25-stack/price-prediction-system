import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { Sparkles, TrendingUp, Download, Share2, Lightbulb } from 'lucide-react';

import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import InsightCard from '../../components/ui/InsightCard';
import FilterDropdown from '../../components/ui/FilterDropdown';
import ToggleButtonGroup from '../../components/ui/ToggleButtonGroup';

import {
  foodItemOptions, marketOptions, horizonOptions,
  priceTrajectoryData, TRAJECTORY_DIVIDER, forecastTableData,
} from '../../data/predictionData';

// ── Chart tooltip ─────────────────────────────────────────────────────────────
function PriceTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border-default bg-white px-3 py-2 shadow-md text-xs">
      <p className="font-semibold text-text-primary mb-1">{label}</p>
      {payload.map((entry) =>
        entry.value != null ? (
          <p key={entry.dataKey} style={{ color: entry.color }}>
            {entry.name}: ₦{Number(entry.value).toLocaleString()}
          </p>
        ) : null,
      )}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function PredictionsPage() {
  const [foodItem, setFoodItem]   = useState('rice-long');
  const [market, setMarket]       = useState('lagos-mile12');
  const [horizon, setHorizon]     = useState('3mo');

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start">

      {/* ── Left Sidebar ──────────────────────────────────────────────────── */}
      <aside className="w-full lg:w-[300px] lg:min-w-[300px]">
        <Card>
          {/* Heading */}
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center">
              <Sparkles size={16} className="text-primary" />
            </div>
            <h2 className="text-sm font-semibold text-text-primary">Forecast Configuration</h2>
          </div>

          {/* Section label */}
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
            Model Parameters
          </p>

          {/* Info box */}
          <div className="bg-primary-light rounded-lg p-3 mb-5">
            <p className="text-[10px] font-semibold text-primary uppercase tracking-wider mb-1">
              Model Specification
            </p>
            <p className="text-xs text-text-secondary leading-relaxed">
              This system uses a hybrid SARIMA-LSTM time series model trained on historical
              food price data for Ogun State between 2002–2025.
            </p>
          </div>

          {/* Form */}
          <div className="flex flex-col gap-4">
            <FilterDropdown
              label="Food Item"
              options={foodItemOptions}
              value={foodItem}
              onChange={setFoodItem}
            />
            <FilterDropdown
              label="Market Location"
              options={marketOptions}
              value={market}
              onChange={setMarket}
            />

            {/* Forecast Horizon — label rendered manually */}
            <div>
              <p className="text-sm font-medium text-text-primary mb-1.5">Forecast Horizon</p>
              <ToggleButtonGroup
                options={horizonOptions}
                selected={horizon}
                onChange={setHorizon}
              />
            </div>

            <Button variant="primary" fullWidth icon={Sparkles}>
              Generate Forecast
            </Button>

            <p className="text-xs text-text-muted italic text-center">
              Processing SARIMA, LSTM, and Hybrid models…
            </p>
          </div>
        </Card>
      </aside>

      {/* ── Right Content ──────────────────────────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col gap-6">

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Price Analysis & Forecasting</h1>
            <p className="text-sm text-text-secondary mt-1">
              Market: Lagos State |{' '}
              Model Confidence:{' '}
              <span className="text-success font-semibold">94.2%</span>
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button variant="secondary" size="sm" icon={Download}>Export Data</Button>
            <Button variant="secondary" size="sm" icon={Share2}>Share Report</Button>
          </div>
        </div>

        {/* Top Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {/* Predicted Price */}
          <Card>
            <p className="text-xs font-medium text-text-muted uppercase tracking-wide">
              Predicted Price (3 Mo)
            </p>
            <p className="text-2xl font-bold text-text-primary mt-2">₦52,000</p>
            <p className="text-sm text-text-secondary">per bag</p>
          </Card>

          {/* Trend Direction */}
          <Card>
            <p className="text-xs font-medium text-text-muted uppercase tracking-wide">
              Trend Direction
            </p>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp size={20} className="text-danger" />
              <p className="text-lg font-bold text-danger">Increasing</p>
            </div>
            <p className="text-xs text-text-secondary mt-1">+12.4% vs last period</p>
          </Card>

          {/* Supply Risk */}
          <Card>
            <p className="text-xs font-medium text-text-muted uppercase tracking-wide">
              Supply Risk Level
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2.5 h-2.5 rounded-full bg-warning flex-shrink-0" />
              <p className="text-lg font-bold text-text-primary">Moderate Risk</p>
            </div>
            <p className="text-xs text-text-secondary mt-1">
              Driven by fuel price volatility and seasonal transitions.
            </p>
          </Card>
        </div>

        {/* Price Trajectory Chart */}
        <Card>
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-text-primary">
                Price Trajectory Analysis
              </h3>
              <p className="text-sm text-text-secondary mt-0.5">
                Historical data vs model forecasts — Aug 2023 to Jun 2024
              </p>
            </div>
            {/* Legend */}
            <div className="flex items-center gap-4 text-xs text-text-secondary flex-shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded bg-[#9CA3AF]" />
                Historical
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded bg-[#F59E0B]" />
                SARIMA
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded bg-[#10B981]" />
                LSTM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-1 rounded bg-[#2563EB]" />
                Hybrid
              </span>
            </div>
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={priceTrajectoryData}
                margin={{ top: 6, right: 16, left: 10, bottom: 6 }}
              >
                <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[25000, 65000]}
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `₦${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<PriceTooltip />} />
                <ReferenceLine
                  x={TRAJECTORY_DIVIDER}
                  stroke="#94A3B8"
                  strokeDasharray="4 4"
                  label={{ value: 'Forecast →', position: 'insideTopRight', fill: '#6B7280', fontSize: 11 }}
                />
                <Line type="monotone" dataKey="historical" name="Historical"
                  stroke="#9CA3AF" strokeWidth={2} dot={false} connectNulls={false} />
                <Line type="monotone" dataKey="sarima" name="SARIMA"
                  stroke="#F59E0B" strokeWidth={2} dot={false} connectNulls={false} strokeDasharray="4 4" />
                <Line type="monotone" dataKey="lstm" name="LSTM"
                  stroke="#10B981" strokeWidth={2} dot={false} connectNulls={false} />
                <Line type="monotone" dataKey="hybrid" name="Hybrid"
                  stroke="#2563EB" strokeWidth={3} dot={false} connectNulls={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Researcher's Note */}
        <InsightCard icon={Lightbulb} title="Researcher's Note" accentColor="#2563EB" highlighted>
          The hybrid model projects a{' '}
          <strong className="text-text-primary">15% price hike</strong> in rice prices across
          Ogun State markets over the next quarter, driven by post-harvest supply depletion and
          increased cross-border demand. Stakeholders are advised to monitor supply chain
          indicators in the Lagos–Ogun axis closely.
        </InsightCard>

        {/* Forecast Granularity Table */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">
              Forecast Data Granularity
            </p>
            <span className="inline-flex items-center rounded-full border border-border-default px-2.5 py-1 text-xs text-text-secondary">
              Confidence Interval: ±4.5%
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-default text-left">
                  <th className="pb-2 pr-4 text-xs font-semibold text-text-muted uppercase tracking-wide">Month</th>
                  <th className="pb-2 pr-4 text-xs font-semibold text-text-muted uppercase tracking-wide">SARIMA (₦)</th>
                  <th className="pb-2 pr-4 text-xs font-semibold text-text-muted uppercase tracking-wide">LSTM (₦)</th>
                  <th className="pb-2 pr-4 text-xs font-semibold text-primary uppercase tracking-wide">Hybrid Model (₦)</th>
                  <th className="pb-2 text-xs font-semibold text-text-muted uppercase tracking-wide">Variance (%)</th>
                </tr>
              </thead>
              <tbody>
                {forecastTableData.map((row) => (
                  <tr key={row.month} className="border-b border-border-default last:border-b-0">
                    <td className="py-3 pr-4 font-medium text-text-primary">{row.month}</td>
                    <td className="py-3 pr-4 text-text-secondary">{row.sarima}</td>
                    <td className="py-3 pr-4 text-text-secondary">{row.lstm}</td>
                    <td className="py-3 pr-4 font-bold text-primary">{row.hybrid}</td>
                    <td className="py-3 text-danger font-medium">{row.variance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

      </div>
    </div>
  );
}
