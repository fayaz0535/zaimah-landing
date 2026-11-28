export default function Logo({ sub = true }: { sub?: boolean }) {
  return (
    <span className="logo">
      <span className="logo__mark" aria-label="ZAIMAH">
        <span aria-hidden="true">Z</span>
        <span className="a" aria-hidden="true">A</span>
        <span className="i" aria-hidden="true">I</span>
        <span aria-hidden="true">MAH</span>
      </span>
      {sub && <span className="logo__sub">Technologies</span>}
    </span>
  );
}
