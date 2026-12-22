import SectionHead from "./SectionHead";
import Trajectory from "./Trajectory";
import { experience, education } from "@/data/site";

function Entry({ item, kind, i }) {
  return (
    <article className="entry" data-reveal style={{ "--d": `${i * 0.05}s` }}>
      <div className="entry__meta mono">
        <span className="entry__kind">{kind}</span>
        <span>{item.period}</span>
      </div>
      <div className="entry__body">
        <h3 className="entry__role">{item.role}</h3>
        <p className="entry__org serif-i">{item.org}</p>
        <ul className="entry__points">
          {item.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Experience() {
  const all = [
    ...experience.map((item) => ({ item, kind: "Kerja" })),
    ...education.map((item) => ({ item, kind: "Pendidikan" })),
  ];
  return (
    <section id="pengalaman" className="section experience">
      <SectionHead index="04" title="Lintasan" note="trajectory so far" />
      <Trajectory>
        {all.map(({ item, kind }, i) => (
          <Entry key={item.role + item.org} item={item} kind={kind} i={i} />
        ))}
      </Trajectory>
    </section>
  );
}
