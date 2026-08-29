import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/content/site";
import { isStaging } from "@/lib/site-env";
import { getDictionary } from "@/content/i18n";
import { Cursor } from "@/components/motion/cursor";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import "./globals.css";

// Signal typography: Space Grotesk for display, IBM Plex Mono for the
// metadata readouts and card detail lines. Neither has any CJK coverage.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// The Hong Kong CJK faces are deliberately NOT loaded here. Declaring them in
// the root layout ships their stylesheet — ~520KB of unicode-range slices — on
// every page, including the English ones, which are the primary version. They
// are loaded in the Chinese route layouts instead, so the cost is code-split
// onto the routes that actually need it. See src/app/zh-hk/layout.tsx.

// English is the primary version, so the document language is English and the
// Chinese routes declare their own language on the subtree they own.
const en = getDictionary("en");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Belt and braces with robots.txt: a crawler that ignores robots.txt still
  // sees noindex on staging. Absent entirely in production.
  ...(isStaging ? { robots: { index: false, follow: false } } : {}),
  title: { default: en.meta.title, template: `%s — ${site.name}` },
  description: en.meta.description,
  openGraph: {
    title: en.meta.title,
    description: en.meta.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    // Drawn at exactly 1200x630 by scripts/make-og-image.swift, and
    // language-neutral so one file serves all three locales.
    //
    // NOTE: this whole openGraph block is the ENGLISH one. Next merges
    // metadata shallowly, so a locale page that sets only title and
    // description still inherits these English values — which is exactly the
    // bug that shipped. The locale pages spread socialFor() to override it.
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.domain}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: en.meta.title,
    description: en.meta.description,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <head>
        {/*
          Runs before first paint, so a visitor who chose light never sees a
          frame of dark (or the reverse). It must be inline and synchronous:
          this is a static export, so there is no server to read the preference
          and no way to stamp the attribute during render. Wrapped in try/catch
          because localStorage throws in some private-browsing modes, and a
          throw here would block the whole document.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("ryanxu-theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <SmoothScrollProvider />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
