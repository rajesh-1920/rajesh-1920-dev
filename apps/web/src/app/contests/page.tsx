import type { Metadata } from "next";

import CpStats from "@/components/sections/CpStats";
import { BackToTop } from "@/components/ui/BackToTop";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Competitive Programming & Contests",
  description: `Online judge profiles and complete onsite programming contest records of ${site.name} — Codeforces, LeetCode, CodeChef, ICPC Asia Dhaka Regionals, national IUPCs, and solo honors.`,
  alternates: { canonical: "/contests" },
  openGraph: {
    title: `Competitive Programming & Contests | ${site.name}`,
    description:
      "Complete ICPC Asia Dhaka Regional, national IUPC, and solo programming contest records alongside online judge stats.",
    url: `${site.url}/contests`,
  },
};

export default function ContestsPage() {
  return (
    <>
      <ProgressBar />
      <CpStats standalone />
      <BackToTop />
    </>
  );
}
