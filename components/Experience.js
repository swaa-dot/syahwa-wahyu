import SectionHead from "./SectionHead";
import Trajectory from "./Trajectory";
import { experience, education } from "@/data/site";

export default function Experience() {
  const all = [
    ...experience.map((item) => ({ ...item, kind: "Work" })),
    ...education.map((item) => ({ ...item, kind: "Education" })),
  ];
  return (
    <section id="experience" className="section experience">
      <SectionHead index="4" title="Story arcs" note="experience so far" />
      <Trajectory>
        {all.map((item) => (
          <article className="entry" data-reveal key={item.role + item.org}>
            <div className="entry__meta">
              <span className="tag">{item.kind}</span>
              <span>{item.period}</span>
            </div>
            <div>
              <h3 className="entry__role">{item.role}</h3>
              <p className="entry__org">{item.org}</p>
              <ul className="entry__points">
                {item.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </Trajectory>
    </section>
  );
}
