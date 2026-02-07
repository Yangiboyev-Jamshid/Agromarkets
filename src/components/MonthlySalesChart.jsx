import React from 'react';

// Simple responsive SVG line chart for monthly sales
const MonthlySalesChart = ({ data = [], labels = [], height = 160 }) => {
  if (!data || data.length === 0) return <div className="text-sm text-gray-500">Ma'lumot mavjud emas</div>;

  const max = Math.max(...data) * 1.1;
  const min = 0;
  const width = 600; // viewBox width
  const padding = 24;
  const innerWidth = width - padding * 2;
  const stepX = innerWidth / (data.length - 1 || 1);

  const points = data.map((d, i) => {
    const x = padding + i * stepX;
    const y = padding + (height - padding * 2) * (1 - (d - min) / (max - min || 1));
    return [x, y];
  });

  const pathD = points.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`)).join(' ');
  const areaD = `${pathD} L ${padding + innerWidth} ${height - padding} L ${padding} ${height - padding} Z`;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        {/* area */}
        <path d={areaD} fill="rgba(34,197,94,0.12)" stroke="none" />
        {/* line */}
        <path d={pathD} fill="none" stroke="#16a34a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {/* points */}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r="3.5" fill="#16a34a" />
          </g>
        ))}

        {/* x labels */}
        {labels && labels.map((lab, i) => (
          <text key={i} x={padding + i * stepX} y={height - 6} fontSize="10" textAnchor="middle" fill="#374151">{lab}</text>
        ))}

        {/* y axis ticks */}
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const y = padding + (height - padding * 2) * (1 - t);
          const value = Math.round(min + (max - min) * t);
          return (
            <g key={i}>
              <line x1={padding} x2={padding + innerWidth} y1={y} y2={y} stroke="#e6f4ea" />
              <text x={6} y={y + 3} fontSize="9" fill="#6b7280">{value}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default MonthlySalesChart;
