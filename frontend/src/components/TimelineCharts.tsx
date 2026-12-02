import type { Timelines } from "../types";

interface TimelineChartsProps {
  timelines: Timelines;
}

function BarChart({
  data,
  dates,
  label,
  color,
  unit,
}: {
  data: number[];
  dates: string[];
  label: string;
  color: string;
  unit: string;
}) {
  if (!data.length || data.every((v) => v === 0)) {
    return (
      <div className="chart-card">
        <h3 className="chart-title">{label}</h3>
        <div className="chart-empty">No data available</div>
      </div>
    );
  }

  const max = Math.max(...data, 1);
  const barWidth = 36;
  const gap = 12;
  const chartHeight = 160;
  const labelHeight = 20;

  return (
    <div className="chart-card">
      <h3 className="chart-title">{label}</h3>
      <div className="chart-container">
        <svg
          width={data.length * (barWidth + gap) + gap}
          height={chartHeight + labelHeight + 10}
          viewBox={`0 0 ${data.length * (barWidth + gap) + gap} ${chartHeight + labelHeight + 10}`}
        >
          {data.map((value, i) => {
            const barH = (value / max) * (chartHeight - 20);
            const x = gap + i * (barWidth + gap);
            const y = chartHeight - barH - 5;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barH}
                  rx={4}
                  fill={color}
                  opacity={0.85}
                >
                  <title>{`${dates[i]}: ${value}${unit}`}</title>
                </rect>
                <text
                  x={x + barWidth / 2}
                  y={chartHeight + labelHeight - 5}
                  textAnchor="middle"
                  fill="#8892b0"
                  fontSize="10"
                >
                  {dates[i].slice(5)}
                </text>
                {value > 0 && (
                  <text
                    x={x + barWidth / 2}
                    y={y - 6}
                    textAnchor="middle"
                    fill={color}
                    fontSize="11"
                    fontWeight="600"
                  >
                    {value}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default function TimelineCharts({ timelines }: TimelineChartsProps) {
  return (
    <section className="timeline-section">
      <h2 className="section-title">
        <span className="section-icon">📈</span>
        Articles Collected
      </h2>
      <div className="charts-grid">
        <BarChart
          data={timelines.articles_daily_7d}
          dates={timelines.dates_7d}
          label="Articles per Day"
          color="#00d4aa"
          unit=" articles"
        />
      </div>
    </section>
  );
}
