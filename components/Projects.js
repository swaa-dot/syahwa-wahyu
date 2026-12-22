import SectionHead from "./SectionHead";
import ProjectList from "./ProjectList";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section id="proyek" className="section projects">
      <SectionHead index="02" title="Eksperimen" note="selected projects" />
      <p className="section__lead" data-reveal>
        Tiap proyek dicatat seperti laporan praktikum: <em className="serif-i">situation</em>,{" "}
        <em className="serif-i">task</em>, <em className="serif-i">action</em>, <em className="serif-i">result</em>.
        Klik baris untuk membuka catatannya.
      </p>
      <ProjectList projects={projects} />
    </section>
  );
}
