import SectionHead from "./SectionHead";
import ContactForm from "./ContactForm";
import { site, contactLinks } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <SectionHead index="5" title="Next episode" note="starring you?" />

      <div className="contact__grid">
        <div>
          <p className="contact__big" data-reveal>
            Have a system that needs building? Tell me about it.
          </p>
          <ul className="socials">
            {contactLinks.filter((s) => site.links[s.key]).map((s) => (
              <li key={s.key} data-reveal>
                <a href={site.links[s.key]} target="_blank" rel="noopener noreferrer" className="social" data-cursor="Open">
                  {s.label}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm profile={site.links.linkedin} />
      </div>
    </section>
  );
}
