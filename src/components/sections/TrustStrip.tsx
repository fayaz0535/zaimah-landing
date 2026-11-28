import { TRUST_BADGES } from "@/lib/site";

export default function TrustStrip() {
  return (
    <div className="trust" aria-label="Credentials">
      <div className="container">
        <ul>
          {TRUST_BADGES.map((b) => (
            <li key={b.label}>
              <span aria-hidden="true">{b.flag}</span>
              {b.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
