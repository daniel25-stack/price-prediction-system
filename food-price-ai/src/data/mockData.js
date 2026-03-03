// --- Stat Cards ---
export const mockStatCards = [
  { label: 'Rice (per kg)', value: '$0.82', change: '+3.2%', trend: 'up' },
  { label: 'Wheat (per kg)', value: '$0.54', change: '-1.1%', trend: 'down' },
  { label: 'Maize (per kg)', value: '$0.31', change: '+5.7%', trend: 'up' },
  { label: 'Soybean (per kg)', value: '$1.20', change: '-0.4%', trend: 'down' },
];

// --- Price Trends (12 months) ---
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const mockPriceTrends = months.map((month, i) => ({
  date: month,
  rice: +(0.75 + Math.sin(i / 2) * 0.06 + i * 0.005).toFixed(3),
  wheat: +(0.50 + Math.cos(i / 2) * 0.04 + i * 0.003).toFixed(3),
  maize: +(0.28 + Math.sin(i / 3) * 0.03 + i * 0.002).toFixed(3),
}));

// --- Forecast Data ---
export const mockForecastData = Array.from({ length: 30 }, (_, i) => ({
  date: `Day ${i + 1}`,
  actual: i < 20 ? +(0.80 + Math.sin(i / 4) * 0.05).toFixed(3) : null,
  predicted: +(0.80 + Math.sin(i / 4) * 0.05 + (Math.random() - 0.5) * 0.02).toFixed(3),
}));

// --- Predictions Table ---
export const mockPredictions = [
  { commodity: 'Rice', price: '$0.86/kg', change: '+4.9%', direction: 'up', confidence: '87%' },
  { commodity: 'Wheat', price: '$0.52/kg', change: '-3.7%', direction: 'down', confidence: '91%' },
  { commodity: 'Maize', price: '$0.33/kg', change: '+6.5%', direction: 'up', confidence: '78%' },
  { commodity: 'Soybean', price: '$1.18/kg', change: '-1.7%', direction: 'down', confidence: '83%' },
  { commodity: 'Sugar', price: '$0.45/kg', change: '+2.1%', direction: 'up', confidence: '74%' },
  { commodity: 'Palm Oil', price: '$1.05/kg', change: '-0.8%', direction: 'down', confidence: '80%' },
];

// --- Model Metrics ---
export const mockModelMetrics = [
  { label: 'MAE', value: '0.024' },
  { label: 'RMSE', value: '0.038' },
  { label: 'R²', value: '0.94' },
  { label: 'MAPE', value: '3.1%' },
];

// --- Error by Model ---
export const mockErrorByModel = [
  { model: 'LSTM', mae: 0.024, rmse: 0.038 },
  { model: 'XGBoost', mae: 0.031, rmse: 0.047 },
  { model: 'ARIMA', mae: 0.045, rmse: 0.062 },
  { model: 'Ensemble', mae: 0.019, rmse: 0.031 },
];

// --- Correlation Matrix ---
export const mockCorrelationLabels = ['Price', 'Rainfall', 'Oil', 'USD', 'Yield'];
export const mockCorrelationMatrix = [
  [1.0,  -0.6,  0.7,  0.5, -0.8],
  [-0.6,  1.0, -0.3, -0.2,  0.7],
  [0.7,  -0.3,  1.0,  0.6, -0.5],
  [0.5,  -0.2,  0.6,  1.0, -0.4],
  [-0.8,  0.7, -0.5, -0.4,  1.0],
];

// --- Seasonal Data ---
export const mockSeasonalData = months.map((month, i) => ({
  month,
  index: +(100 + Math.sin((i / 11) * Math.PI * 2) * 15).toFixed(1),
}));
