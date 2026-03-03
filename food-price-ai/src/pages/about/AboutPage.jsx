import {
  TriangleAlert, Target, Search, Settings,
  ClipboardList, BarChart3, Cog, TrendingUp, CheckCircle2,
} from 'lucide-react';
import Card from '../../components/ui/Card';

// ── Gear SVG decoration ────────────────────────────────────────────────────────
function GearDecor({ size = 120 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

// ── Timeline step ──────────────────────────────────────────────────────────────
function TimelineStep({ icon: Icon, title, description, isLast = false, children }) {
  return (
    <div className="flex gap-4">
      {/* Connector column */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-sm">
          <Icon size={17} />
        </div>
        {!isLast && (
          <div className="mt-1 w-px flex-1 bg-primary/20" style={{ minHeight: '1.5rem' }} />
        )}
      </div>

      {/* Content */}
      <div className={`${isLast ? 'pb-0' : 'pb-7'} min-w-0`}>
        <p className="text-sm font-semibold text-text-primary">{title}</p>
        <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">{description}</p>
        {children && <div className="mt-3">{children}</div>}
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">
          Project Methodology &amp; Research Details
        </h1>
        <p className="mt-2 text-sm text-text-secondary leading-relaxed max-w-2xl">
          A comprehensive investigation into hybrid SARIMA-LSTM architectures for food price
          forecasting in Nigerian commodity markets — methodology, data pipeline, and technical
          validation framework.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid gap-8 grid-cols-1 lg:grid-cols-[350px_1fr]">

        {/* ── Left Column ───────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-6">

          {/* Problem Statement */}
          <Card>
            <div className="flex items-center gap-3 mb-3">
              <div className="rounded-lg bg-amber-50 p-2">
                <TriangleAlert size={17} className="text-amber-500" />
              </div>
              <h3 className="text-base font-semibold text-primary">Problem Statement</h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Food price volatility in developing nations poses a critical threat to household food
              security and economic stability. Sub-Saharan African markets, particularly Nigeria,
              experience unpredictable price shocks driven by climatic disruptions, supply chain
              fragility, and currency fluctuation — demanding data-driven forecasting solutions.
            </p>
          </Card>

          {/* Research Objectives */}
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-primary-light p-2">
                <Target size={17} className="text-primary" />
              </div>
              <h3 className="text-base font-semibold text-primary">Research Objectives</h3>
            </div>
            <ul className="space-y-3">
              {[
                'Evaluate SARIMA for seasonal trend capture',
                'Implement LSTM for non-linear residual analysis',
                'Develop hybrid model minimizing MAPE below 5%',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Scope of Study */}
          <Card>
            <div className="flex items-center gap-3 mb-3">
              <div className="rounded-lg bg-primary-light p-2">
                <Search size={17} className="text-primary" />
              </div>
              <h3 className="text-base font-semibold text-primary">Scope of Study</h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Analysis covers{' '}
              <strong className="text-text-primary">12 commodity categories</strong> across{' '}
              <strong className="text-text-primary">52 monitored markets</strong> in Ogun State
              and surrounding regions. Data spans{' '}
              <strong className="text-text-primary">January 2018 to June 2024</strong>,
              encompassing major macroeconomic events, seasonal cycles, and supply disruptions for
              robust model training and validation.
            </p>
          </Card>
        </div>

        {/* ── Right Column ──────────────────────────────────────────────────── */}
        <Card className="relative overflow-hidden">
          {/* Decorative gears */}
          <div className="pointer-events-none absolute -bottom-6 -right-6 opacity-5 text-gray-500">
            <GearDecor size={180} />
          </div>
          <div className="pointer-events-none absolute bottom-24 right-28 opacity-5 text-gray-500">
            <GearDecor size={100} />
          </div>

          {/* Card header */}
          <div className="mb-7 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary-light p-2">
                <Settings size={17} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary">Technical Architecture</h3>
            </div>

            {/* Tech badges */}
            <div className="flex items-center gap-2 flex-shrink-0 flex-wrap justify-end">
              {['PYTHON 3.10', 'TENSORFLOW', 'SCIKIT-LEARN'].map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center rounded-full border border-primary px-2.5 py-1 text-[10px] font-semibold tracking-wider text-primary"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Timeline pipeline */}
          <div>
            <TimelineStep
              icon={ClipboardList}
              title="Data Collection & Ingestion"
              description="Automated scraping of Market Information Systems (MIS) and API integration with global price indices for cross-border correlation analysis."
            />

            <TimelineStep
              icon={BarChart3}
              title="Feature Engineering & Preprocessing"
              description="Lag feature generation, seasonal decomposition, outlier removal using Isolation Forest, and Min-Max normalization for neural network readiness."
            />

            <TimelineStep
              icon={Cog}
              title="Hybrid Modeling (SARIMA + LSTM)"
              description="Dual-stream architecture: SARIMA handles linear seasonality and deterministic trends while the LSTM network models non-linear residual shocks."
            >
              {/* Sub-cards */}
              <div className="flex gap-4">
                <div className="flex-1 rounded-lg border border-primary/20 bg-primary-light/50 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted mb-1">
                    LINEAR COMPONENT
                  </p>
                  <p className="text-sm font-bold text-primary mb-1">
                    SARIMA (p,d,q)(P,D,Q)s
                  </p>
                  <p className="text-xs text-text-secondary">
                    Captures Autoregressive &amp; Moving Average Trends
                  </p>
                </div>
                <div className="flex-1 rounded-lg border border-primary/20 bg-primary-light/50 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted mb-1">
                    NON-LINEAR COMPONENT
                  </p>
                  <p className="text-sm font-bold text-primary mb-1">
                    Stacked LSTM Cells
                  </p>
                  <p className="text-xs text-text-secondary">
                    Memory Gates for Long-term Dependency
                  </p>
                </div>
              </div>
            </TimelineStep>

            <TimelineStep
              icon={TrendingUp}
              title="Forecasting & Evaluation"
              description="Final prediction output with 95% confidence intervals and real-time dashboard visualization of performance metrics (MAPE, RMSE, MAE)."
              isLast
            />
          </div>
        </Card>
      </div>
    </>
  );
}
