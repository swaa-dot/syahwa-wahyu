import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Hud from "@/components/Hud";
import MusicPlayer from "@/components/MusicPlayer";
import { site, navLinks, music } from "@/data/site";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "id_ID",
    type: "website",
  },
};

export const viewport = { themeColor: "#0a0b0d" };

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <a href="#utama" className="skip-link">Lompat ke konten</a>
        <Loader />
        <Cursor />
        <Hud links={navLinks} />
        {children}
        <MusicPlayer tracks={music} />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
