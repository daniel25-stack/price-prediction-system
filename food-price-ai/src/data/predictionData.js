// ── Filter options ────────────────────────────────────────────────────────────
export const foodItemOptions = [
  { value: 'rice-long',  label: 'Rice (Long Grain)' },
  { value: 'rice-ofada', label: 'Rice (Ofada)'       },
  { value: 'beans',      label: 'Beans (Brown)'      },
  { value: 'yam',        label: 'Yam (Pounded)'      },
  { value: 'tomato',     label: 'Tomato (1 kg)'      },
];

export const marketOptions = [
  { value: 'lagos-mile12', label: 'Lagos (Mile 12)'   },
  { value: 'lagos-oshodi', label: 'Lagos (Oshodi)'    },
  { value: 'ibadan',       label: 'Ibadan (Bodija)'   },
  { value: 'abeokuta',     label: 'Abeokuta (Kuto)'   },
  { value: 'sagamu',       label: 'Sagamu Market'     },
];

export const horizonOptions = [
  { value: '1mo', label: '1 Mo' },
  { value: '3mo', label: '3 Mo' },
  { value: '6mo', label: '6 Mo' },
];

// ── Price trajectory chart data ───────────────────────────────────────────────
// historical: grey line Aug '23 → Jan '24
// sarima / lstm / hybrid: prediction lines Jan '24 → Jun '24
// Reference line sits at "Jan '24"
export const priceTrajectoryData = [
  { month: "Aug '23", historical: 35200, sarima: null,  lstm: null,  hybrid: null  },
  { month: "Sep '23", historical: 37400, sarima: null,  lstm: null,  hybrid: null  },
  { month: "Oct '23", historical: 39100, sarima: null,  lstm: null,  hybrid: null  },
  { month: "Nov '23", historical: 41600, sarima: null,  lstm: null,  hybrid: null  },
  { month: "Dec '23", historical: 43800, sarima: null,  lstm: null,  hybrid: null  },
  { month: "Jan '24", historical: 45200, sarima: 45000, lstm: 45400, hybrid: 45200 },
  { month: "Feb '24", historical: null,  sarima: 46800, lstm: 47100, hybrid: 46950 },
  { month: "Mar '24", historical: null,  sarima: 48300, lstm: 48700, hybrid: 48500 },
  { month: "Apr '24", historical: null,  sarima: 48500, lstm: 47200, hybrid: 47850 },
  { month: "May '24", historical: null,  sarima: 50200, lstm: 49800, hybrid: 50000 },
  { month: "Jun '24", historical: null,  sarima: 52800, lstm: 51500, hybrid: 52100 },
];

export const TRAJECTORY_DIVIDER = "Jan '24";

// ── Forecast granularity table ────────────────────────────────────────────────
export const forecastTableData = [
  { month: 'April 2024', sarima: '₦48,500', lstm: '₦47,200', hybrid: '₦47,850', variance: '2.3%' },
  { month: 'May 2024',   sarima: '₦50,200', lstm: '₦49,800', hybrid: '₦50,000', variance: '1.8%' },
  { month: 'June 2024',  sarima: '₦52,800', lstm: '₦51,500', hybrid: '₦52,100', variance: '2.5%' },
];
