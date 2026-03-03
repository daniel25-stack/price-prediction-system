// Simple CSS-based heatmap for correlation / intensity grids
export default function Heatmap({ data, rowLabels, colLabels }) {
  const max = Math.max(...data.flat().map(Math.abs));

  function getColor(value) {
    const intensity = Math.abs(value) / max;
    if (value >= 0) return `rgba(37, 99, 235, ${intensity})`;
    return `rgba(220, 38, 38, ${intensity})`;
  }

  return (
    <div className="overflow-auto">
      <table className="text-xs border-collapse">
        <thead>
          <tr>
            <th className="p-1" />
            {colLabels.map((col) => (
              <th key={col} className="p-1 font-medium text-gray-600 text-center whitespace-nowrap">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, ri) => (
            <tr key={ri}>
              <td className="p-1 font-medium text-gray-600 whitespace-nowrap pr-2">{rowLabels[ri]}</td>
              {row.map((val, ci) => (
                <td
                  key={ci}
                  title={val.toFixed(2)}
                  className="w-10 h-10 text-center font-mono"
                  style={{ backgroundColor: getColor(val), color: Math.abs(val) / max > 0.5 ? '#fff' : '#111' }}
                >
                  {val.toFixed(1)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
