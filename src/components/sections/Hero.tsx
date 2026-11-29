import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroBackdrop from "@/components/ui/HeroBackdrop";
import { COMPANY, PRODUCTS, STATS } from "@/lib/site";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className="container hero__grid">
        <div>
          <span className="hero__badge">{COMPANY.location} · AI technology company</span>
          <h1 id="hero-title">
            We build AI that <span className="text-grad">works</span> for UAE businesses.
          </h1>
          <p className="hero__lead">
            {COMPANY.name} designs, ships and runs intelligent software from Dubai:
            WhatsApp booking agents, autonomous delivery pipelines and custom AI systems
            built around how your business actually operates.
          </p>
          <div className="hero__ctas">
            <Link href="/#contact" className="btn btn--primary btn--lg">
              Talk to us <ArrowRight className="icon" />
            </Link>
            <Link href="/#products" className="btn btn--ghost btn--lg">Explore our products</Link>
          </div>
          <dl className="hero__stats" aria-label="Key figures">
            {STATS.map((s) => (
              <div className="hero__stat" key={s.label}>
                <dt className="visually-hidden">{s.label}</dt>
                <dd><b>{s.value}</b><span>{s.label}</span></dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="product-tile product-tile--a">
            <div className="product-tile__head">
              <span className="product-tile__name">{PRODUCTS.funnl.name}</span>
              <span className="pill pill--teal pill--live">{PRODUCTS.funnl.status}</span>
            </div>
            <p>WhatsApp booking agent for UAE SMEs</p>
            <div className="chat-bubbles">
              <span className="me">Hi, do you have a slot on Saturday afternoon?</span>
              <span>Yes! {PRODUCTS.funnl.agentName} here. I have 2:30pm or 4:00pm with Sara. Which works for you?</span>
              <span className="me">4pm please</span>
              <span>Booked ✓ Saturday 4:00pm with Sara. I&apos;ll send a reminder the day before.</span>
            </div>
          </div>
          <div className="product-tile product-tile--b">
            <div className="product-tile__head">
              <span className="product-tile__name">{PRODUCTS.sprintx.name}</span>
              <span className="pill pill--indigo">{PRODUCTS.sprintx.status}</span>
            </div>
            <p>Feature request → reviewed pull request</p>
            <div className="pipeline">
              <span className="done">Stories</span><i>→</i>
              <span className="done">Architecture</span><i>→</i>
              <span className="done">Code</span><i>→</i>
              <span className="done">Tests</span><i>→</i>
              <span className="done">Security</span><i>→</i>
              <span>PR #142</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
