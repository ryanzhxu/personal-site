import type { Metadata } from "next";
import { alternatesFor, getDictionary } from "@/content/i18n";
import { ResumeView } from "@/components/site/resume-view";

const dict = getDictionary("en");

export const metadata: Metadata = {
  title: dict.resume.heading,
  alternates: { canonical: "/resume/", languages: alternatesFor("/resume/") },
};

export default function ResumePage() {
  return <ResumeView dict={dict} />;
}
