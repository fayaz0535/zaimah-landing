import { TESTIMONIALS } from "@/lib/site";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section--line" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">What clients say</p>
          <h2 id="testimonials-title">Built for how business works here</h2>
        </div>

        <ul className="testi-grid" role="list">
          {TESTIMONIALS.map((t, i) => (
            <li key={t.name} className="card testi" data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
              <div className="testi__stars" role="img" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote>“{t.quote}”</blockquote>
              <cite>
                <b>{t.name}</b>
                <span>{t.role}</span>
              </cite>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
