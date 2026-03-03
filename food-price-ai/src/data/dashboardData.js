export const dashboardMetrics = {
  currentPrice: {
    value: 850.0,
    unit: '/kg',
    change: '+2.4%',
    period: 'from last week',
  },
  predictedPrice: {
    value: 920.45,
    unit: '/kg',
    change: '8.2%',
    label: 'Estimated Increase',
  },
  modelAccuracy: {
    value: '94.2%',
    label: 'Confidence',
    change: '+0.5%',
    note: 'after retraining',
  },
};

export const priceTrendData = [
  { month: 'Jan 2024', actual: 720, lstm: null, sarima: null },
  { month: 'Feb 2024', actual: 745, lstm: null, sarima: null },
  { month: 'Mar 2024', actual: 768, lstm: null, sarima: null },
  { month: 'Apr 2024', actual: 789, lstm: null, sarima: null },
  { month: 'May 2024', actual: 804, lstm: null, sarima: null },
  { month: 'Jun 2024', actual: 818, lstm: null, sarima: null },
  { month: 'Jul 2024', actual: 832, lstm: null, sarima: null },
  { month: 'Aug 2024', actual: 850, lstm: null, sarima: null },
  { month: 'Sep 2024', actual: 862, lstm: null, sarima: null },
  { month: 'Oct 2024', actual: 875, lstm: null, sarima: null },
  { month: 'Nov 2024', actual: 886, lstm: null, sarima: null },
  { month: 'Dec 2024', actual: 900, lstm: null, sarima: null },
  { month: 'Jan 2025', actual: null, lstm: 908, sarima: 892 },
  { month: 'Feb 2025', actual: null, lstm: 916, sarima: 898 },
  { month: 'Mar 2025', actual: null, lstm: 924, sarima: 904 },
  { month: 'Apr 2025', actual: null, lstm: 932, sarima: 907 },
  { month: 'May 2025', actual: null, lstm: 940, sarima: 910 },
];

export const trainingLossData = [
  { epoch: 'Epoch 1', loss: 0.92 },
  { epoch: 'Epoch 10', loss: 0.64 },
  { epoch: 'Epoch 25', loss: 0.38 },
  { epoch: 'Epoch 50', loss: 0.21 },
  { epoch: 'Final', loss: 0.11 },
];

export const seasonalityHeatmapData = [
  { month: 'J', value: 30 },
  { month: 'F', value: 36 },
  { month: 'M', value: 48 },
  { month: 'A', value: 54 },
  { month: 'M', value: 61 },
  { month: 'J', value: 77 },
  { month: 'J', value: 58 },
  { month: 'A', value: 84 },
  { month: 'S', value: 66 },
  { month: 'O', value: 50 },
  { month: 'N', value: 43 },
  { month: 'D', value: 37 },
];
