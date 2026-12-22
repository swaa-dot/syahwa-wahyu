import SectionHead from "./SectionHead";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";
import { site, contactLinks } from "@/data/site";

export default function Contact() {
  return (
    <section id="kontak" className="section contact">
      <SectionHead index="05" title="Sinyal" note="send a signal" />

      <div className="contact__grid">
        <div>
          <p className="contact__big" data-reveal>
            Punya sistem yang perlu <em className="serif-i">digerakkan</em>? Kirim sinyal, saya balas.
          </p>
          <CopyEmail email={site.email} />
          <ul className="socials">
            {contactLinks.filter((s) => site.links[s.key]).map((s, i) => (
              <li key={s.key} data-reveal style={{ "--d": `${i * 0.06}s` }}>
                <a href={site.links[s.key]} target="_blank" rel="noopener noreferrer" className="social" data-cursor="buka">
                  <span className="mono">0{i + 1}</span>
                  <span className="social__label">{s.label}</span>
                  <span className="social__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm email={site.email} />
      </div>
    </section>
  );
}
