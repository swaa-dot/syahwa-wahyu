import HeroSky from "./HeroSky";
import { City, Wires, Character, Roof } from "./HeroArt";
import { SplitChars } from "./Split";
import { site } from "@/data/site";

export default function Hero() {
  const [first, ...rest] = site.name.split(" ");

  return (
    <section className="hero" data-mood="day" aria-labelledby="hero-title">
      <div className="hero__stage">
        <HeroSky />
        <City />
        <Wires />

        <h1 id="hero-title" className="hero__title">
          <SplitChars text={first} delay={0.1} />
          <SplitChars text={rest.join(" ")} delay={0.32} className="hero__last" />
        </h1>

        <Roof />
        <Character />

        <div className="petals" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ "--x": `${(i * 37) % 100}%`, "--t": `${9 + ((i * 5) % 8)}s`, "--w": `${-i * 1.7}s`, "--z": 0.6 + ((i * 3) % 5) / 6 }} />
          ))}
        </div>
      </div>

      <div className="hero__foot">
        <p className="hero__role hero__fade" style={{ "--d": "0.6s" }}>
          {site.role}
        </p>
        <p className="hero__intro hero__fade" style={{ "--d": "0.7s" }}>
          {site.intro}
        </p>
        <p className="hero__cta hero__fade" style={{ "--d": "0.8s" }}>
          <a href="#projects" className="btn">See my projects</a>
          <a href="#contact" className="btn btn--ghost">Contact me</a>
        </p>
      </div>
    </section>
  );
}
