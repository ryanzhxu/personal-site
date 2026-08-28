import type { Metadata } from "next";
import { alternatesFor, getDictionary } from "@/content/i18n";
import { socialFor } from "@/lib/metadata";
import { ColophonView } from "@/components/site/colophon-view";

const dict = getDictionary("zh-cn");

export const metadata: Metadata = {
  title: dict.colophon.heading,
  description: dict.colophon.intro,
  alternates: { canonical: "/zh-cn/colophon/", languages: alternatesFor("/colophon/") },
  ...socialFor(dict, "/colophon/"),
};

export default function ColophonPage() {
  return <ColophonView dict={dict} />;
}
