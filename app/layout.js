import { Archivo, Caveat_Brush } from "next/font/google";
import Loader from "@/components/Loader";
import Effects from "@/components/Effects";
import Hud from "@/components/Hud";
import MusicPlayer from "@/components/MusicPlayer";
import { site, navLinks, music } from "@/data/site";
import "./globals.css";

// One variable family covers both the wide title lettering and the body text.
const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--font-sans" });
const brush = Caveat_Brush({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-brush" });

export const metadata = {
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
};

export const viewport = { themeColor: "#1677ff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${brush.variable}`} suppressHydrationWarning>
      <body>
        <noscript>
          <style>{`.loader{display:none}html body{overflow:auto!important}[data-reveal],.hero__fade,.split__char{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">Skip to content</a>
        <Loader />
        <Hud links={navLinks} />
        {children}
        <MusicPlayer tracks={music} />
        <Effects />
      </body>
    </html>
  );
}
