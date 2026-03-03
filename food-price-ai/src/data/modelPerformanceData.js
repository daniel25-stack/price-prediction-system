export const validationMeta = {
  suiteLabel: '\u2298 MODEL VALIDATION SUITE',
  trainingTag:
    'Hybrid SARIMA-LSTM model trained on Ogun State food price data (2002\u20132025)',
  lastUpdated: 'February 28, 2026',
  datasetLabel: 'Dataset: FY23-Q3',
  validationId: 'VAL-4409-XP',
  confidenceScore: '0.982',
};

export const topValidationMetrics = {
  bestModel: {
    title: 'Best Performing Model',
    value: 'Hybrid Model',
    status: 'Verified Production Ready',
  },
  minMape: {
    title: 'Minimum Observed MAPE',
    value: '4.2%',
    delta: '-0.8%',
    context: 'v2.4 Baseline Comparison',
  },
  rmseGain: {
    title: 'Hybrid RMSE Improvement',
    value: '+18.4%',
    delta: '+2.1%',
    context: 'Compared to Vanilla LSTM',
  },
};

export const errorMetricsRows = [
  {
    model: 'SARIMA',
    rmse: '12.45',
    mae: '8.74',
    mape: '6.8%',
    dotColor: '#9CA3AF',
    highlight: false,
  },
  {
    model: 'LSTM',
    rmse: '9.12',
    mae: '6.21',
    mape: '5.1%',
    dotColor: '#1E3A8A',
    highlight: false,
  },
  {
    model: 'Hybrid',
    rmse: '7.18',
    mae: '4.86',
    mape: '4.2%',
    dotColor: '#2563EB',
    highlight: true,
  },
];

export const residualHistogramData = [
  { bucket: '-2.0\u03C3', count: 6 },
  { bucket: '-1.3\u03C3', count: 14 },
  { bucket: '-0.7\u03C3', count: 28 },
  { bucket: '0.0', count: 44 },
  { bucket: '+0.7\u03C3', count: 29 },
  { bucket: '+1.3\u03C3', count: 13 },
  { bucket: '+2.0\u03C3', count: 5 },
];

export const rmseBenchmarkData = [
  { model: 'SARIMA', rmse: 12.45, color: '#9CA3AF' },
  { model: 'LSTM', rmse: 9.12, color: '#1E3A8A' },
  { model: 'HYBRID', rmse: 7.18, color: '#2563EB' },
];

export const synthesisChecklist = [
  'Captures weekly price cycles from SARIMA decomposition.',
  'Improves white noise filtering across outlier-heavy intervals.',
  'Strengthens supply chain resilience forecasting under shocks.',
];

export const rmseInsight =
  'The Hybrid model demonstrates a 42% error reduction compared to the SARIMA baseline on volatile commodity data.';
