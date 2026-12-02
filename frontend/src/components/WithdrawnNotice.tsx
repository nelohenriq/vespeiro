export default function WithdrawnNotice() {
  return (
    <section className="section-card">
      <h2 className="section-title">
        <span className="section-icon">⚠️</span>
        Analysis metrics withdrawn
      </h2>
      <p>
        Narrative divergence, Lusa dependency, silence detection, parliament
        gap, advertising correlation, the ownership network and the capture
        score have been withdrawn. Control checks showed they did not reliably
        measure what they claimed. Please do not cite earlier values.
      </p>
      <p>
        <strong>Correction:</strong> the divergence score previously shown for
        Público came from an invented test article, not from its journalism.
        Some ownership information was also wrong.
      </p>
      <p>
        Each metric will return only after it has been checked against
        hand-labelled articles. Article counts below remain available.
      </p>
    </section>
  );
}
