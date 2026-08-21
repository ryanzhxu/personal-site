import type { Metadata } from "next";
import { alternatesFor, getDictionary } from "@/content/i18n";
import { HomeView } from "@/components/site/home-view";

const dict = getDictionary("en");

export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
  alternates: { canonical: "/", languages: alternatesFor("/") },
};

export default function HomePage() {
  return <HomeView dict={dict} />;
}
