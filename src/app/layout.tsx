import Pointer from "@/components/Pointer";
import { searchIndex } from "@/lib/search";
import Footer from "@/components/Footer";
import localFont from "next/font/local";
import { Preferences } from "@/components/Preferences";
import Header from "@/components/Header";
import { profile } from "@/content/profile";
import { words } from "@/content/labels";
import { pageMeta } from "@/lib/meta";
import "./globals.css";

const dm = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  display: "swap",
});
export const metadata = pageMeta(profile.name, "/");
const firstPaint = `(()=>{const d=document.documentElement.dataset;d.motion=matchMedia('(prefers-reduced-motion:reduce)').matches?'off':'on';try{if(localStorage.getItem('theme')==='champagne')d.theme='champagne';const m=localStorage.getItem('motion');if(m==='on'||m==='off')d.motion=m}catch{}})()`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="paper" data-motion="off">
      <head>
        <script dangerouslySetInnerHTML={{ __html: firstPaint }} />
      </head>
      <body className={dm.className}>
        <a href="#main" className="skip">
          {words.skip}
        </a>
        <Preferences>
          <Header entries={searchIndex()} />
          <Pointer />
          <main id="main">{children}</main>
          <Footer />
        </Preferences>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
