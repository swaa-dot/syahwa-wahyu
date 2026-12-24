import SectionHead from "./SectionHead";
import ParticleLab from "./ParticleLab";
import { skills } from "@/data/site";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <SectionHead index="3" title="Power-ups" note="grab one and throw it" />
      <p className="section__lead" data-reveal>
        The tools I use day to day. Turn the dial to change which way they fall, switch gravity off, or set off a blast.
      </p>
      <ParticleLab skills={skills} />
    </section>
  );
}
