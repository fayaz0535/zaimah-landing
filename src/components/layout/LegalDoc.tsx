import { COMPANY } from "@/lib/site";

export interface LegalSection {
  title: string;
  body: string;
  bullets?: readonly string[];
}

export default function LegalDoc({
  title,
  updated,
  intro,
  sections,
  footerQuestion,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: readonly LegalSection[];
  footerQuestion: string;
}) {
  return (
    <main id="main-content">
      <div className="container legal">
        <p className="eyebrow">Legal</p>
        <h1 style={{ fontSize: "clamp(32px, 4.5vw, 44px)" }}>{title}</h1>
        <p className="legal__updated">Last updated: {updated} · {COMPANY.legalName}, {COMPANY.licence}</p>
        <p style={{ fontSize: 17, marginBottom: 36 }}>{intro}</p>

        {sections.map((s, i) => (
          <section key={s.title} aria-labelledby={`legal-${i}`}>
            <h2 id={`legal-${i}`}>{i + 1}. {s.title}</h2>
            <p>{s.body}</p>
            {s.bullets && (
              <ul>
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </section>
        ))}

        <div className="note">
          {footerQuestion}{" "}
          <a href={`mailto:${COMPANY.email}`} style={{ color: "var(--indigo)", fontWeight: 600 }}>{COMPANY.email}</a>
        </div>
      </div>
    </main>
  );
}
