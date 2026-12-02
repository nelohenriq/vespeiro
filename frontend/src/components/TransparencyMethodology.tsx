import type { StatsPayload } from "../types";
import { formatDate, formatNumber } from "../api";
import WithdrawnNotice from "./WithdrawnNotice";

interface Props {
  stats: StatsPayload;
}

export default function TransparencyMethodology({ stats }: Props) {
  return (
    <div className="transparency-page">
      {/* Hero */}
      <section className="transparency-hero">
        <h1>📖 Transparency &amp; Methodology</h1>
        <p className="transparency-subtitle">
          What Vespeiro collects, and what it does not yet measure.
        </p>
      </section>

      {/* Quick Stats */}
      <section className="transparency-stats">
        <div className="transparency-stat-card">
          <span className="transparency-stat-value">
            {formatNumber(stats.sources.articles_total)}
          </span>
          <span className="transparency-stat-label">Articles collected</span>
        </div>
        <div className="transparency-stat-card">
          <span className="transparency-stat-value">
            {stats.sources.total}
          </span>
          <span className="transparency-stat-label">Sources tracked</span>
        </div>
      </section>

      <WithdrawnNotice />

      {/* Methodology */}
      <section className="transparency-section">
        <h2>🔬 Methodology</h2>

        <div className="methodology-item">
          <h3>Data Collection</h3>
          <p>
            Articles come from RSS feeds and public websites. We collect
            metadata (title, URL, date, summary) and, where available,
            extracted text. Automatic collection is currently paused; the last
            collection date is shown at the top of the page.
          </p>
        </div>

      </section>

      {/* Known Limitations */}
      <section className="transparency-section">
        <h2>⚠️ Known Limitations</h2>
        <div className="limitations-grid">
          <div className="limitation-card">
            <h3>RSS-only collection</h3>
            <p>
              We primarily collect from RSS feeds, which may miss articles
              behind paywalls or not syndicated. Paywalled content is captured
              as headline + summary only.
            </p>
          </div>
          <div className="limitation-card">
            <h3>Language coverage</h3>
            <p>
              International sources are primarily in English, Spanish, and
              French. Key media in German, Chinese, Arabic, and Russian are not
              yet monitored — creating a Western-centric bias.
            </p>
          </div>
        </div>
      </section>

      {/* Data Sources */}
      <section className="transparency-section">
        <h2>📡 Data Sources</h2>
        <p>
          Vespeiro tracks {stats.sources.total} sources across
          multiple categories:
        </p>
        <div className="sources-table-wrapper">
          <table className="sources-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Sources</th>
                <th>Languages</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Agency</td>
                <td>Lusa</td>
                <td>PT</td>
              </tr>
              <tr>
                <td>Portuguese Media</td>
                <td>
                  RTP, Público, Expresso, Observador, Correio da Manhã, JN,
                  DN, SIC Notícias, TVI, Renascença, ECO, Notícias ao Minuto,
                  SAPO 24, Jornal de Negócios
                </td>
                <td>PT</td>
              </tr>
              <tr>
                <td>International</td>
                <td>
                  Reuters, Associated Press, BBC, The Guardian, El País, Le
                  Monde, DW, France24, NYT, Al Jazeera
                </td>
                <td>EN, ES, FR, DE, AR</td>
              </tr>
              <tr>
                <td>Government</td>
                <td>portugal.gov.pt, presidencia.pt</td>
                <td>PT</td>
              </tr>
              <tr>
                <td>Parliament</td>
                <td>debates.parlamento.pt</td>
                <td>PT</td>
              </tr>
              <tr>
                <td>Official Gazette</td>
                <td>Diário da República (dre.pt)</td>
                <td>PT</td>
              </tr>
              <tr>
                <td>Regulator</td>
                <td>ERC (reports)</td>
                <td>PT</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Open Source & API */}
      <section className="transparency-section">
        <h2>🔓 Open Source &amp; Public API</h2>
        <div className="transparency-grid">
          <div className="transparency-card cta-card">
            <h3>📂 Source Code</h3>
            <p>
              All code is available on GitHub under an open-source license.
              Contributions, bug reports, and feature requests are welcome.
            </p>
            <a
              href="https://github.com/nelohenriq/vespeiro"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link"
            >
              github.com/nelohenriq/vespeiro →
            </a>
          </div>
          <div className="transparency-card cta-card">
            <h3>🔌 Public API</h3>
            <p>
              Raw data is available via a free REST API (Supabase PostgREST).
              No API key required. Full documentation in the repository.
            </p>
            <a
              href="https://github.com/nelohenriq/vespeiro/blob/main/docs/api.md"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link"
            >
              API Documentation →
            </a>
          </div>
          <div className="transparency-card cta-card">
            <h3>📊 Raw Data</h3>
            <p>
              Article and source counts are available as a static JSON file.
            </p>
            <a
              href={`${import.meta.env.BASE_URL}stats.json`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link"
            >
              stats.json →
            </a>
          </div>
          <div className="transparency-card cta-card">
            <h3>🐛 Report Issues</h3>
            <p>
              Found a bug? Data doesn't look right? Open an issue on GitHub.
              We track all corrections publicly.
            </p>
            <a
              href="https://github.com/nelohenriq/vespeiro/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link"
            >
              Issue Tracker →
            </a>
          </div>
        </div>
      </section>

      {/* License */}
      <section className="transparency-section">
        <h2>📜 License &amp; Attribution</h2>
        <p>
          <strong>Vespeiro code:</strong> Open source (MIT License).
        </p>
        <p>
          <strong>Derived metrics:</strong> CC-BY 4.0 — free to use with
          attribution.
        </p>
        <p>
          <strong>Article metadata:</strong> Derived from publicly available
          RSS feeds and public government websites. Attribution to original
          publishers is included in all data.
        </p>
        <p>
          <strong>DRE appointments:</strong> Public government data from
          Diário da República Eletrónico — freely redistributable.
        </p>
        <p className="methodology-note">
          💰 Vespeiro operates at <strong>$0/month</strong>. No paid APIs, no
          servers. Everything runs on GitHub Actions (free tier for public
          repos), Supabase (free tier), and GitHub Pages (free hosting).
        </p>
      </section>

      {/* Footer */}
      <footer className="transparency-footer">
        <p>
          Data generated: {formatDate(stats.generated_at)} • Version: 1.0
        </p>
        <p>
          <strong>🐝 Vespeiro — Media Narrative Intelligence Platform</strong>
        </p>
      </footer>
    </div>
  );
}
