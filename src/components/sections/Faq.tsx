import { Plus } from "lucide-react";
import { FAQ } from "@/lib/site";

export default function Faq() {
  return (
    <section id="faq" className="section section--alt section--line" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title">Questions we hear most</h2>
        </div>
        <div className="faq" data-reveal>
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <Plus size={18} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
