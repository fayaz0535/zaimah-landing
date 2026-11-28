import { PROCESS } from "@/lib/site";

export default function Process() {
  return (
    <section id="process" className="section section--line" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">How we work</p>
          <h2 id="process-title">Transparent from the first call to long after launch</h2>
          <p>A structured process built around your outcomes, with working software and clear communication at every step.</p>
        </div>

        <ol className="process-grid" role="list" data-reveal>
          {PROCESS.map((p) => (
            <li key={p.step} className="process-step">
              <div className="process-step__num">{p.step}</div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
