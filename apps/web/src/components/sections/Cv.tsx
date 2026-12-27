"use client";

import Link from "next/link";
import { useState } from "react";

import { cv } from "@/data/cv";
import { CountUp } from "@/components/ui/CountUp";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import {
  AwardIcon,
  CheckIcon,
  CodeChefIcon,
  CodeforcesIcon,
  GithubIcon,
  GraduationCapIcon,
  LeetCodeIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PrinterIcon,
  SparklesIcon,
  StarIcon,
} from "@/components/ui/Icons";

type Tab = "overview" | "education" | "certifications" | "honors";

const tabs: { id: Tab; label: string }[] = [
  { id: "overview", label: "Executive Summary" },
  { id: "education", label: "Education & Academics" },
  { id: "honors", label: "Awards & CP Honors" },
  { id: "certifications", label: "Certifications & Training" },
];

export default function Cv() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const {
    name,
    tagline,
    location,
    phone,
    email,
    summary,
    education,
    competitiveProgramming,
    certifications,
  } = cv;

  return (
    <section id="cv" className="section-padding">
      <div className="container-x">
        <div className="text-center">
          <p className="section-eyebrow">
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>Interactive Resume</span>
          </p>
          <h2 className="section-title mt-2">Curriculum Vitae</h2>
        </div>

        {/* Download Hero Banner */}
        <div className="mt-9 max-w-5xl mx-auto rounded-3xl border border-border-strong bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/70 dark:from-bg-secondary dark:via-bg-tertiary dark:to-bg-secondary p-6 sm:p-8 shadow-card">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-block rounded-full border border-accent-primary/25 bg-accent-primary/10 px-3 py-1 text-xs font-semibold text-accent-primary">
                ATS-Optimized &amp; Verified
              </span>
              <h3 className="font-display text-2xl font-bold text-ink-primary">{name}</h3>
              <p className="text-sm text-ink-secondary">{tagline}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-tertiary pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-3.5 w-3.5 text-accent-primary" />
                  {location}
                </span>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent-primary transition-colors"
                >
                  <MailIcon className="h-3.5 w-3.5 text-accent-secondary" />
                  {email}
                </a>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent-primary transition-colors"
                >
                  <PhoneIcon className="h-3.5 w-3.5 text-accent-tertiary" />
                  {phone}
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-2 shrink-0">
              <div className="flex flex-col sm:flex-row md:flex-col gap-2">
                <DownloadCvButton
                  label="Download CV (PDF)"
                  className="btn btn-primary justify-center shadow-lg"
                  iconClassName="h-4 w-4"
                  ariaLabel="Build and download latest Rajesh Biswas CV PDF"
                />
                <Link
                  href="/cv"
                  className="btn btn-outline justify-center text-xs print:hidden"
                >
                  <PrinterIcon className="h-3.5 w-3.5" />
                  <span>Printable View</span>
                </Link>
              </div>

              <div className="flex items-center justify-center gap-2 pt-1">
                <a
                  href={`https://${cv.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border-subtle bg-bg-secondary p-2 text-ink-secondary hover:text-ink-primary hover:border-accent-primary/40 transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={`https://${cv.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border-subtle bg-bg-secondary p-2 text-ink-secondary hover:text-ink-primary hover:border-accent-primary/40 transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={`https://${cv.codeforces}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border-subtle bg-bg-secondary p-2 text-ink-secondary hover:text-ink-primary hover:border-accent-primary/40 transition-colors"
                  aria-label="Codeforces"
                >
                  <CodeforcesIcon className="h-4 w-4 text-accent-secondary" />
                </a>
                <a
                  href={`https://${cv.leetcode}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border-subtle bg-bg-secondary p-2 text-ink-secondary hover:text-ink-primary hover:border-accent-primary/40 transition-colors"
                  aria-label="LeetCode"
                >
                  <LeetCodeIcon className="h-4 w-4 text-accent-amber" />
                </a>
                <a
                  href={`https://${cv.codechef}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border-subtle bg-bg-secondary p-2 text-ink-secondary hover:text-ink-primary hover:border-accent-primary/40 transition-colors"
                  aria-label="CodeChef"
                >
                  <CodeChefIcon className="h-4 w-4 text-amber-700 dark:text-amber-500" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Interactive CV Explorer */}
        <div className="mt-7 max-w-5xl mx-auto overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-md shadow-card">
          {/* Tab Navigation Bar */}
          <div className="border-b border-border-subtle bg-bg-tertiary/40 px-4 py-3 sm:px-6">
            <div
              role="tablist"
              aria-label="Curriculum Vitae sections"
              className="flex flex-wrap justify-center sm:justify-start gap-1.5"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-accent-primary text-white dark:text-slate-950 shadow-sm"
                        : "text-ink-secondary hover:text-ink-primary hover:bg-bg-secondary/60"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content Display */}
          <div className="p-6 sm:p-8" role="tabpanel">
            {activeTab === "overview" && (
              <div className="animate-fade-in space-y-5">
                <h3 className="font-display text-lg font-bold text-ink-primary flex items-center gap-2">
                  <SparklesIcon className="h-4 w-4 text-accent-primary" />
                  <span>Professional Summary</span>
                </h3>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {summary}
                </p>
                <div className="pt-4 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="rounded-xl border border-border-subtle bg-bg-tertiary/70 p-4">
                    <p className="text-xs text-ink-tertiary font-semibold uppercase tracking-wider">
                      Solved Problems
                    </p>
                    <p className="text-xl font-extrabold text-accent-primary mt-1">
                      <CountUp
                        end={competitiveProgramming.totalProblems}
                        suffix="+"
                        separator
                      />
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-bg-tertiary/70 p-4">
                    <p className="text-xs text-ink-tertiary font-semibold uppercase tracking-wider">
                      Onsite Contests
                    </p>
                    <p className="text-xl font-extrabold text-accent-secondary mt-1">
                      <CountUp end={competitiveProgramming.onsiteContests} suffix="+" />
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-bg-tertiary/70 p-4">
                    <p className="text-xs text-ink-tertiary font-semibold uppercase tracking-wider">
                      Current Semester
                    </p>
                    <p className="text-xl font-extrabold text-accent-tertiary mt-1">
                      {education.semester}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "education" && (
              <div className="animate-fade-in space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-primary/10 text-accent-primary mt-1">
                      <GraduationCapIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink-primary">
                        {education.degree}
                      </h3>
                      <p className="text-sm font-semibold text-accent-secondary">
                        {education.university}
                      </p>
                      <p className="text-xs text-ink-tertiary mt-1">
                        {education.semester} • Cumulative GPA:{" "}
                        <strong className="text-ink-primary">{education.cgpa}</strong>
                      </p>
                    </div>
                  </div>

                  <span className="self-start rounded-full border border-border-strong bg-bg-tertiary px-3 py-1 text-xs font-mono font-medium text-ink-tertiary">
                    Expected {education.expectedGraduation}
                  </span>
                </div>

                <div className="pt-4 border-t border-border-subtle">
                  <p className="text-xs uppercase font-semibold text-ink-tertiary tracking-wider mb-2">
                    Key Undergraduate Coursework &amp; Competencies:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Data Structures & Algorithms",
                      "Graph Theory",
                      "Dynamic Programming",
                      "Segment Trees",
                      "Disjoint Set Union (DSU)",
                      "Operating Systems",
                      "Database Management Systems",
                      "Object-Oriented Programming (C++/Java)",
                      "x86-64 Systems & Assembly",
                      "Software Engineering",
                    ].map((course) => (
                      <span
                        key={course}
                        className="rounded-md border border-border-subtle bg-bg-tertiary px-2.5 py-1 text-xs text-ink-secondary"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "honors" && (
              <div className="animate-fade-in space-y-4">
                <h3 className="font-display text-lg font-bold text-ink-primary flex items-center gap-2">
                  <AwardIcon className="h-5 w-5 text-accent-amber" />
                  <span>Competitive Programming Honors</span>
                </h3>
                <ul className="space-y-3">
                  {competitiveProgramming.awards.map((award, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-border-subtle bg-bg-tertiary/50 p-4"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                        <StarIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm font-medium text-ink-primary">
                        {award}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <a
                    href="#cp"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-primary hover:underline"
                  >
                    <span>View full competitive programming &amp; contest record</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            )}

            {activeTab === "certifications" && (
              <div className="animate-fade-in space-y-4">
                <h3 className="font-display text-lg font-bold text-ink-primary flex items-center gap-2">
                  <AwardIcon className="h-5 w-5 text-accent-primary" />
                  <span>Specialized Camps &amp; Training</span>
                </h3>
                <div className="space-y-3">
                  {certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-tertiary/50 p-4"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-primary/10 text-accent-primary">
                        <CheckIcon className="h-4 w-4" />
                      </div>
                      <p className="text-sm font-semibold text-ink-primary">{cert}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href="/activities"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-primary hover:underline"
                  >
                    <span>View all workshops, courses, summits &amp; camps</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
