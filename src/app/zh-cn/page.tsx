import type { Metadata } from "next";
import { alternatesFor, getDictionary } from "@/content/i18n";
import { HomeView } from "@/components/site/home-view";

const dict = getDictionary("zh-cn");

export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
  alternates: { canonical: "/zh-cn/", languages: alternatesFor("/") },
};

export default function LocalisedHomePage() {
  return <HomeView dict={dict} />;
}
