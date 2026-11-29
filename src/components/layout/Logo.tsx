/**
 * Wordmark. The letters are presentational; the accessible name is the
 * visually-hidden text so screen readers hear "ZAIMAH Technologies" once.
 */
export default function Logo({ sub = true }: { sub?: boolean }) {
  return (
    <span className="logo">
      <span className="visually-hidden">ZAIMAH {sub ? "Technologies" : ""}</span>
      <span className="logo__mark" aria-hidden="true">
        <span>Z</span>
        <span className="ai">AI</span>
        <span>MAH</span>
      </span>
      {sub && <span className="logo__sub" aria-hidden="true">Technologies</span>}
    </span>
  );
}
