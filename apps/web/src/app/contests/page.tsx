import type { Metadata } from "next";

import CpStats from "@/components/sections/CpStats";
import { BackToTop } from "@/components/ui/BackToTop";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Competitive Programming & Contests",
  description: `Online judge profiles and onsite programming contest achievements of ${site.name} — Codeforces, LeetCode, CodeChef, ICPC Asia Dhaka Regionals, national IUPCs, and solo honors.`,
  alternates: { canonical: "/" },
  openGraph: {
    title: `Competitive Programming & Contests | ${site.name}`,
    description:
      "Online judge stats (2,000+ problems solved) combined with ICPC Asia Dhaka Regionals, national IUPCs, and solo programming contest achievements.",
    url: `${site.url}/#cp`,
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
