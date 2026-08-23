import type { Metadata } from "next";
import { alternatesFor, getDictionary } from "@/content/i18n";
import { HomeView } from "@/components/site/home-view";

const dict = getDictionary("zh-hk");

export const metadata: Metadata = {
  // `absolute` bypasses the root layout's "%s — Ryan Xu" template. These
  // titles already begin with the name, so the template appended it twice.
  title: { absolute: dict.meta.title },
  description: dict.meta.description,
  alternates: { canonical: "/zh-hk/", languages: alternatesFor("/") },
};

export default function LocalisedHomePage() {
  return <HomeView dict={dict} />;
}
