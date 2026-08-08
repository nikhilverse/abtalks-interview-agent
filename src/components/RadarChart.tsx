'use client';

interface CompetencyScore {
  label: string;
  score: number; // 0-100
}

interface RadarChartProps {
  data: CompetencyScore[];
  size?: number;
}

export default function RadarChart({ data, size = 320 }: RadarChartProps) {
  const center = size / 2;
  const radius = (size / 2) - 45;
  const total = data.length;

  if (total === 0) return null;

  // Calculate coordinates for polygon points
  const points = data.map((d, i) => {
    const angle = (Math.PI * 2 / total) * i - (Math.PI / 2);
    const r = (d.score / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return `${x},${y}`;
  }).join(' ');

  // Grid concentric rings (20%, 40%, 60%, 80%, 100%)
  const rings = [0.2, 0.4, 0.6, 0.8, 1.0];

  return (
    <div className="relative flex flex-col items-center justify-center p-2">
      <svg width={size} height={size} className="overflow-visible">
        {/* Concentric Grid Circles */}
        {rings.map((ringFactor, idx) => (
          <circle
            key={idx}
            cx={center}
            cy={center}
            r={radius * ringFactor}
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeDasharray={idx === rings.length - 1 ? 'none' : '3 3'}
            strokeWidth="1"
          />
        ))}

        {/* Axis Lines & Labels */}
        {data.map((d, i) => {
          const angle = (Math.PI * 2 / total) * i - (Math.PI / 2);
          const xEnd = center + radius * Math.cos(angle);
          const yEnd = center + radius * Math.sin(angle);

          // Label placement offset
          const labelRadius = radius + 22;
          const lx = center + labelRadius * Math.cos(angle);
          const ly = center + labelRadius * Math.sin(angle);

          return (
            <g key={i}>
              <line
                x1={center}
                y1={center}
                x2={xEnd}
                y2={yEnd}
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="1"
              />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#94a3b8"
                fontSize="10"
                fontWeight="500"
                className="select-none"
              >
                {d.label} ({d.score}%)
              </text>
            </g>
          );
        })}

        {/* Filled Data Polygon */}
        <polygon
          points={points}
          fill="rgba(83, 109, 246, 0.25)"
          stroke="#536df6"
          strokeWidth="2"
        />

        {/* Data Point Dots */}
        {data.map((d, i) => {
          const angle = (Math.PI * 2 / total) * i - (Math.PI / 2);
          const r = (d.score / 100) * radius;
          const x = center + r * Math.cos(angle);
          const y = center + r * Math.sin(angle);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4"
              fill="#fbbf24"
              stroke="#0b0f17"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>
    </div>
  );
}
