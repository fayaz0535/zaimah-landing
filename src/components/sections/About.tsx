import { CheckCircle2 } from "lucide-react";
import { COMPANY, STATS, WHY_US } from "@/lib/site";

export default function About() {
  const initials = COMPANY.founder.name.split(" ").map((n) => n[0]).join("").slice(0, 2);

  return (
    <section id="about" className="section section--alt section--line" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-copy" data-reveal>
          <p className="eyebrow">About us</p>
          <h2 id="about-title">
            Think forward. <span className="text-grad">Build different.</span>
          </h2>
          <p style={{ marginTop: 18 }}>
            {COMPANY.name} is a Dubai-based technology company founded to close the gap between
            what AI can do and what businesses here actually need. We build intelligent software and
            deliver the engineering, consulting and growth services around it.
          </p>
          <p>
            Our own products come first because they keep us honest: every lesson from running AI in
            production for real customers feeds back into the work we do for yours.
          </p>
          <ul className="checklist" role="list">
            {WHY_US.map((w) => (
              <li key={w}><CheckCircle2 size={18} />{w}</li>
            ))}
          </ul>
        </div>

        <div className="about-side" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          <div className="stat-grid" role="list" aria-label="Company figures">
            {STATS.map((s) => (
              <div key={s.label} className="card stat-card" role="listitem">
                <b className="text-grad">{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="card founder">
            <div className="founder__avatar" aria-hidden="true">{initials}</div>
            <div>
              <div className="founder__name">{COMPANY.founder.name}</div>
              <div className="founder__role">{COMPANY.founder.role}, {COMPANY.name}</div>
              <p>
                Twenty-plus years leading enterprise technology programmes, now focused on making
                production-grade AI practical for businesses in the UAE.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
