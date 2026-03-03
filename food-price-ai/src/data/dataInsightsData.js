// ── Filter options ────────────────────────────────────────────────────────────
export const commodityOptions = [
  { value: 'rice-long',  label: 'Rice (Long Grain)'      },
  { value: 'beans',      label: 'Beans (Brown)'           },
  { value: 'yam',        label: 'Yam (Pounded)'           },
  { value: 'tomato',     label: 'Tomato (1 kg)'           },
  { value: 'maize',      label: 'Maize (White)'           },
];

export const regionOptions = [
  { value: 'north-central', label: 'North-Central (Kano)'  },
  { value: 'south-west',    label: 'South-West (Lagos)'    },
  { value: 'south-east',    label: 'South-East (Enugu)'    },
  { value: 'north-west',    label: 'North-West (Abuja)'    },
  { value: 'south-south',   label: 'South-South (PH)'      },
];

export const timelineOptions = [
  { value: '2022-2024', label: '2022 - 2024' },
  { value: '2020-2024', label: '2020 - 2024' },
  { value: '2018-2024', label: '2018 - 2024' },
  { value: '2015-2024', label: '2015 - 2024' },
];

// ── Historical trend (Jan 2022 → May 2024) ────────────────────────────────────
// MA(12) begins once 12 data points exist (Jan 2023+)
export const historicalTrendData = [
  { month: 'Jan 22', actual: 840,  ma12: null  },
  { month: 'Feb 22', actual: 856,  ma12: null  },
  { month: 'Mar 22', actual: 864,  ma12: null  },
  { month: 'Apr 22', actual: 878,  ma12: null  },
  { month: 'May 22', actual: 886,  ma12: null  },
  { month: 'Jun 22', actual: 912,  ma12: null  },
  { month: 'Jul 22', actual: 907,  ma12: null  },
  { month: 'Aug 22', actual: 924,  ma12: null  },
  { month: 'Sep 22', actual: 938,  ma12: null  },
  { month: 'Oct 22', actual: 920,  ma12: null  },
  { month: 'Nov 22', actual: 909,  ma12: null  },
  { month: 'Dec 22', actual: 896,  ma12: null  },
  { month: 'Jan 23', actual: 912,  ma12: 895   },
  { month: 'Feb 23', actual: 928,  ma12: 902   },
  { month: 'Mar 23', actual: 950,  ma12: 911   },
  { month: 'Apr 23', actual: 965,  ma12: 921   },
  { month: 'May 23', actual: 978,  ma12: 932   },
  { month: 'Jun 23', actual: 1014, ma12: 946   },
  { month: 'Jul 23', actual: 998,  ma12: 957   },
  { month: 'Aug 23', actual: 1024, ma12: 970   },
  { month: 'Sep 23', actual: 1048, ma12: 985   },
  { month: 'Oct 23', actual: 1032, ma12: 996   },
  { month: 'Nov 23', actual: 1020, ma12: 1004  },
  { month: 'Dec 23', actual: 1007, ma12: 1011  },
  { month: 'Jan 24', actual: 1028, ma12: 1019  },
  { month: 'Feb 24', actual: 1044, ma12: 1028  },
  { month: 'Mar 24', actual: 1060, ma12: 1038  },
  { month: 'Apr 24', actual: 1075, ma12: 1047  },
  { month: 'May 24', actual: 1088, ma12: 1055  },
];

// Dashed horizontal reference line at overall average
export const TREND_AVG_REFERENCE = 980;

// ── Seasonal heatmap ──────────────────────────────────────────────────────────
// values are ₦/kg price indices; null = future/incomplete (dashed border)
// 2024 Aug–Dec (indices 7–11) are null → dashed
export const heatmapData = [
  { year: 2022, values: [840, 856, 864, 878, 886, 912, 907, 924, 938, 920, 909, 896] },
  { year: 2023, values: [912, 928, 950, 965, 978, 1014, 998, 1024, 1048, 1032, 1020, 1007] },
  { year: 2024, values: [1028, 1044, 1060, 1075, 1088, 1098, 1112, null, null, null, null, null] },
];

// ── Monthly price volatility (std dev ₦) ─────────────────────────────────────
export const volatilityData = [
  { month: 'Jan', stdDev: 12.4 },
  { month: 'Feb', stdDev: 10.1 },
  { month: 'Mar', stdDev: 15.3 },
  { month: 'Apr', stdDev: 17.8 },
  { month: 'May', stdDev: 19.4 },
  { month: 'Jun', stdDev: 25.2 },
  { month: 'Jul', stdDev: 23.6 },
  { month: 'Aug', stdDev: 27.8 },
  { month: 'Sep', stdDev: 29.5 },
  { month: 'Oct', stdDev: 21.3 },
  { month: 'Nov', stdDev: 17.2 },
  { month: 'Dec', stdDev: 20.8 },
];
