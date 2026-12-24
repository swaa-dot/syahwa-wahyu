import LocalTime from "./LocalTime";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__sig" aria-hidden="true">
        To be continued
      </p>
      <div className="footer__row">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>
          Local time <LocalTime />
        </span>
        <a href="#main">Back to top</a>
      </div>
    </footer>
  );
}
