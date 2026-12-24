import SectionHead from "./SectionHead";
import ProjectList from "./ProjectList";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <SectionHead index="2" title="Episodes" note="selected projects" />
      <p className="section__lead" data-reveal>
        Every project is told as a short story: the situation, my task, the action I took and the result. Open an
        episode to read it.
      </p>
      <ProjectList projects={projects} />
    </section>
  );
}
