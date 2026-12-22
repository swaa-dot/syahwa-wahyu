import SectionHead from "./SectionHead";
import ParticleLab from "./ParticleLab";
import { skills } from "@/data/site";

export default function Skills() {
  return (
    <section id="keahlian" className="section skills">
      <SectionHead index="03" title="Partikel" note="skills, in motion" />
      <p className="section__lead" data-reveal>
        Alat yang saya pakai sehari-hari, disimulasikan sebagai partikel bermassa. Putar kenop untuk
        mengubah arah gravitasi, matikan gravitasi, atau lempar partikelnya.
      </p>
      <ParticleLab skills={skills} />
    </section>
  );
}
