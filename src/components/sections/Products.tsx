import { ArrowUpRight, Check } from "lucide-react";
import { PRODUCTS } from "@/lib/site";
import Constellation from "@/components/ui/Constellation";

const cards = [
  { ...PRODUCTS.funnl, tone: "teal" as const, btn: "btn--teal" },
  { ...PRODUCTS.sprintx, tone: "indigo" as const, btn: "btn--primary" },
];

export default function Products() {
  return (
    <section id="products" className="section section--alt section--line" aria-labelledby="products-title">
      <Constellation className="constellation constellation--faint" />
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow eyebrow--teal">Our products</p>
          <h2 id="products-title">Two AI platforms. One obsession: your results.</h2>
          <p>We don&apos;t just advise. We ship. Both platforms are in production, solving real problems for UAE businesses today.</p>
        </div>

        <div className="products-grid">
          {cards.map((p, i) => (
            <article key={p.name} className={`card product-card product-card--${p.tone}`} aria-labelledby={`product-${p.name}`} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}>
              <div className="product-card__top">
                <span className={`pill pill--${p.tone}`}>{p.category}</span>
                <span className={`pill pill--${p.tone}${p.status === "Live" ? " pill--live" : ""}`}>{p.status}</span>
              </div>
              <h3 id={`product-${p.name}`}>{p.name}</h3>
              <p className="product-card__headline">{p.headline}</p>
              <p className="product-card__desc">{p.description}</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}><Check size={16} strokeWidth={2.5} />{f}</li>
                ))}
              </ul>
              <p className="product-card__for">For: {p.audience}</p>
              <a href={p.url} className={`btn ${p.btn} self-start`} target="_blank" rel="noopener noreferrer">
                {p.cta} <ArrowUpRight className="icon" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
