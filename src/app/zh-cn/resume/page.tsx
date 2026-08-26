import type { Metadata } from "next";
import { alternatesFor, getDictionary } from "@/content/i18n";
import { socialFor } from "@/lib/metadata";
import { ResumeView } from "@/components/site/resume-view";

const dict = getDictionary("zh-cn");

export const metadata: Metadata = {
  title: dict.resume.heading,
  description: dict.meta.description,
  alternates: { canonical: "/zh-cn/resume/", languages: alternatesFor("/resume/") },
  ...socialFor(dict, "/resume/"),
};

export default function LocalisedResumePage() {
  return <ResumeView dict={dict} />;
}
