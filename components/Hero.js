import HeroScene from "./HeroScene";
import { SplitChars, SplitLines } from "./Split";
import { site } from "@/data/site";

export default function Hero() {
  const [first, ...rest] = site.name.split(" ");
  const last = rest.join(" ");

  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroScene />

      <div className="hero__meta mono">
        <span className="hero__fade" style={{ "--d": "0.1s" }}>ψ(x, t) — portofolio</span>
        <span className="hero__fade" style={{ "--d": "0.2s" }}>Malang, ID · 7.98° S 112.63° E</span>
        <span className="hero__fade hero__status" style={{ "--d": "0.3s" }}>
          <i /> Terbuka untuk proyek &amp; kerja
        </span>
      </div>

      <h1 id="hero-title" className="hero__title">
        <span className="hero__line">
          <SplitChars text={first} delay={0.15} />
        </span>
        <span className="hero__line hero__line--right">
          <em className="hero__eq hero__fade mono" style={{ "--d": "0.9s" }} aria-hidden="true">
            Δx · Δp ≥ ħ/2
          </em>
          <SplitChars text={last} className="serif-i" delay={0.4} />
        </span>
      </h1>

      <div className="hero__foot">
        <p className="hero__role">
          <SplitLines lines={[site.role, "membangun sistem", "yang bergerak."]} delay={0.7} />
        </p>
        <p className="hero__intro hero__fade" style={{ "--d": "1.1s" }}>
          {site.intro}
        </p>
        <a href="#tentang" className="hero__scroll hero__fade" style={{ "--d": "1.3s" }} data-cursor="gulir">
          <span className="mono">Gulir</span>
          <svg viewBox="0 0 24 60" aria-hidden="true">
            <path d="M12 0 C 2 10, 22 20, 12 30 S 2 50, 12 60" />
          </svg>
        </a>
      </div>
    </section>
  );
}
