import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Bar from "@/components/Bar";
import Door from "@/components/Door";
import Foot from "@/components/Foot";
import Friend from "@/components/Friend";
import Notice from "@/components/Notice";
import Turn from "@/components/Turn";
import { site } from "@/data/site";
import "../../public/cookie/cookie.css";
import "../../public/nav/nav.css";
import "./globals.css";

/* The typeface is a file in this repository (src/fonts, with its license), served from this site itself. */
const text = localFont({
  src: [
    { path: "../fonts/source-serif-4-400.woff", weight: "400" },
    { path: "../fonts/source-serif-4-600.woff", weight: "600" },
  ],
  variable: "--font-text-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.address),
  /* Every title says whose home it is. Never only his name. */
  title: { default: `${site.title} (unofficial)`, template: `%s | ${site.title} (unofficial)` },
  description: site.ui.description,
  /* The author and the publisher are the friend who made it, never Eric Osborne. */
  authors: [{ name: site.maker.name, url: site.maker.href }],
  creator: site.maker.name,
  publisher: site.maker.name,
  openGraph: { type: "website", siteName: `${site.title} (unofficial)`, title: `${site.title} (unofficial)`, description: site.ui.description },
  /* Search engines: the switch is `indexable` in src/data/site.ts. */
  robots: site.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  referrer: "no-referrer",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light dark" };

const tone = {
  "--tone-primary": site.tone.primary,
  "--tone-deep": site.tone.deep,
  "--tone-mid": site.tone.mid,
  "--tone-tint": site.tone.tint,
  "--tone-on-dark": site.tone.onDark,
  "--tone-on-dark-soft": site.tone.onDarkSoft,
} as CSSProperties;

/* The same for programs: this site is by drasticstatic and only about Eric Osborne, whose own site is the one named beside his name. */
const maker = { "@type": "Person", name: site.maker.name, url: site.maker.href };
const about = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${site.title} (unofficial)`,
  url: site.address,
  description: site.ui.description,
  author: maker,
  publisher: maker,
  about: { "@type": "Person", name: site.name, url: site.door.href, sameAs: [site.door.href] },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang={site.language} className={text.variable} style={tone} suppressHydrationWarning>
      <head>
        <link rel="author" type="text/plain" href="/humans.txt" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} />
      </head>
      <body>
        <Notice />
        <a href="#main" className="skip">
          {site.ui.skip}
        </a>
        <div className="badge">
          <div className="frame">
            <button type="button" data-notice-open="" aria-haspopup="dialog">
              {site.notice.badge}
              <span> ({site.notice.badgeHint})</span>
            </button>
          </div>
        </div>
        <Door />
        <Bar />
        <main id="main" className="frame" tabIndex={-1}>
          {children}
          <Turn />
          <Friend />
        </main>
        <Foot />
      </body>
    </html>
  );
}
