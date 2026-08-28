import type { Metadata } from "next";
import { alternatesFor, getDictionary } from "@/content/i18n";
import { ColophonView } from "@/components/site/colophon-view";

const dict = getDictionary("en");

export const metadata: Metadata = {
  title: dict.colophon.heading,
  description: dict.colophon.intro,
  alternates: { canonical: "/colophon/", languages: alternatesFor("/colophon/") },
};

export default function ColophonPage() {
  return <ColophonView dict={dict} />;
}
