import type { StatsPayload } from "../types";
import { formatDate, formatNumber } from "../api";

interface HeroMetricsProps {
  stats: StatsPayload;
}

export default function HeroMetrics({ stats }: HeroMetricsProps) {
  const { sources, system } = stats;

  const items = [
    {
      label: "Articles Total",
      value: formatNumber(sources.articles_total),
      sub: system.last_scrape ? `last collected ${formatDate(system.last_scrape)}` : "never collected",
      accent: "#00d4aa",
      icon: "📄",
    },
    {
      label: "Sources Tracked",
      value: `${sources.total}`,
      sub: "Portuguese, international and official",
      accent: "#60a5fa",
      icon: "📡",
    },
  ];

  return (
    <section className="hero-metrics">
      <div className="hero-grid">
        {items.map((item) => (
          <div key={item.label} className="hero-card" style={{ "--accent": item.accent } as React.CSSProperties}>
            <div className="hero-card-header">
              <span className="hero-icon">{item.icon}</span>
              <span className="hero-label">{item.label}</span>
            </div>
            <div className="hero-value">{item.value}</div>
            <div className="hero-sub">{item.sub}</div>
            <div className="hero-accent-bar" style={{ background: item.accent }} />
          </div>
        ))}
      </div>
    </section>
  );
}
