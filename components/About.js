import ScrollWords from "./ScrollWords";
import Counter from "./Counter";
import SectionHead from "./SectionHead";
import { about, projects } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="section about">
      <SectionHead index="1" title="Main character" note="about me" />

      <div className="about__grid">
        <div>
          <ScrollWords text={about.paragraphs[0]} />
          {about.paragraphs.slice(1).map((p) => (
            <p key={p} className="about__p" data-reveal>
              {p}
            </p>
          ))}
        </div>

        <div className="tone" data-reveal>
          <dl className="card frame">
            <div className="card__head">Character profile</div>
            {about.facts.map((f) => (
              <div className="card__row" key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <ul className="stats">
        {about.stats.map((s, i) => (
          <li key={s.key} className="stat" data-reveal style={{ "--d": `${i * 0.08}s` }}>
            <span className="stat__val">
              <Counter value={s.key === "projects" ? projects.length : s.value} />
              {s.unit && <small> {s.unit}</small>}
            </span>
            <span className="stat__label">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
