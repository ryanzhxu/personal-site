import type { Metadata } from "next";
import type { ReactNode } from "react";
import { labSite } from "@/content/lab";

export const metadata: Metadata = {
  metadataBase: new URL(labSite.url),
  // `absolute` opts out of the root layout's `%s — Ryan Xu` title template —
  // a plain string here still gets wrapped by the inherited template, which
  // is exactly the identity mixup this page exists to avoid.
  title: { absolute: labSite.name },
  description: labSite.tagline,
  alternates: { canonical: labSite.url },
  openGraph: {
    title: labSite.name,
    description: labSite.tagline,
    url: labSite.url,
    siteName: labSite.name,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: labSite.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: labSite.name,
    description: labSite.tagline,
    images: ["/og.png"],
  },
};

export default function LabLayout({ children }: { children: ReactNode }) {
  return children;
}
