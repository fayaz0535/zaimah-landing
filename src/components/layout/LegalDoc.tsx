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
        <h1>{title}</h1>
        <p className="legal__updated">Last updated: {updated} · {COMPANY.legalName}, {COMPANY.licence}</p>
        <p className="legal__intro">{intro}</p>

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
          {footerQuestion} <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </div>
      </div>
    </main>
  );
}
