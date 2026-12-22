import LocalTime from "./LocalTime";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__row mono">
        <span>
          Waktu lokal Malang · <LocalTime />
        </span>
        <span>Dibangun dengan Next.js &amp; three.js</span>
        <a href="#utama" className="footer__top" data-magnetic="0.3">
          Kembali ke atas ↑
        </a>
      </div>
      <p className="footer__sig" aria-hidden="true">
        {site.name}
      </p>
      <p className="footer__copy mono">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
