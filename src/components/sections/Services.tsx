import Link from "next/link";
import { ArrowRight, BarChart3, Brain, GraduationCap, Laptop, Megaphone, Server } from "lucide-react";
import { SERVICES } from "@/lib/site";

const ICONS = {
  brain: Brain,
  chart: BarChart3,
  laptop: Laptop,
  server: Server,
  graduation: GraduationCap,
  megaphone: Megaphone,
} as const;

export default function Services() {
  return (
    <section id="services" className="section section--line" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">What we do</p>
          <h2 id="services-title">Six ways we help businesses move faster</h2>
          <p>End-to-end technology for the UAE market, from building your first AI system to growing the demand that feeds it.</p>
        </div>

        <ul className="services-grid" role="list">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.id} id={s.id} className="card card--hover service-card" data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
                <div className={`icon-tile icon-tile--${s.accent}`} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <Link href="/#contact" className="link-arrow" aria-label={`Ask about ${s.title}`}>
                  Ask about this <ArrowRight size={15} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
