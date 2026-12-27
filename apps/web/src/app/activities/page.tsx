import type { Metadata } from "next";

import ActivitiesShowcase from "@/components/sections/ActivitiesShowcase";
import { BackToTop } from "@/components/ui/BackToTop";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Workshops, Courses & Activities",
  description: `Training, courses, workshops, seminars, summits, camps, and scouting activities of ${site.name} — including BAPS National Camp, bongoDev Cython DSA, EDGE Flutter Training, PSTU SkillNet Summit 2026, and more.`,
  alternates: { canonical: "/activities" },
  openGraph: {
    title: `Workshops, Courses & Activities | ${site.name}`,
    description:
      "Programming camps, technical courses, career & AI workshops, summits, and scouting activities.",
    url: `${site.url}/activities`,
  },
};

export default function ActivitiesPage() {
  return (
    <>
      <ProgressBar />
      <ActivitiesShowcase />
      <BackToTop />
    </>
  );
}
