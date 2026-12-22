import ScrollWords from "./ScrollWords";
import Counter from "./Counter";
import SectionHead from "./SectionHead";
import { about, projects } from "@/data/site";

export default function About() {
  return (
    <section id="tentang" className="section about">
      <SectionHead index="01" title="Kondisi awal" note="initial conditions" />

      <div className="about__grid">
        <div className="about__text">
          <ScrollWords text={about.paragraphs[0]} className="about__lead" />
          {about.paragraphs.slice(1).map((p, i) => (
            <p key={i} className="about__p" data-reveal>
              {p}
            </p>
          ))}
        </div>

        <dl className="spec" data-reveal>
          <div className="spec__head mono">
            <span>Lembar spesifikasi</span>
            <span>rev. 2026</span>
          </div>
          {about.facts.map((f) => (
            <div className="spec__row" key={f.label}>
              <dt className="mono">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="constants">
        {about.constants.map((c, i) => (
          <li key={c.symbol} className="constant" data-reveal style={{ "--d": `${i * 0.08}s` }}>
            <span className="constant__sym serif-i">{c.symbol}</span>
            <span className="constant__val">
              <Counter value={c.symbol === "n" ? projects.length : c.value} decimals={c.decimals} />
              {c.unit && <small className="mono"> {c.unit}</small>}
            </span>
            <span className="constant__label mono">{c.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
