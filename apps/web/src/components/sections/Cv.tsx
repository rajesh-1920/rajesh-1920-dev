"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { cv } from "@/data/cv";
import { site } from "@/data/site";
import { copyTextToClipboard } from "@/lib/clipboard";
import { CountUp } from "@/components/ui/CountUp";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import { LocalTime } from "@/components/ui/LocalTime";
import {
  AwardIcon,
  CheckIcon,
  CodeChefIcon,
  CodeforcesIcon,
  CopyIcon,
  FacebookIcon,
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

const socialIcons: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  GitHub: { icon: GithubIcon, color: "" },
  LinkedIn: { icon: LinkedinIcon, color: "text-sky-600 dark:text-sky-400" },
  Facebook: { icon: FacebookIcon, color: "text-blue-600 dark:text-blue-400" },
  Codeforces: { icon: CodeforcesIcon, color: "text-accent-secondary" },
  LeetCode: { icon: LeetCodeIcon, color: "text-amber-600 dark:text-amber-400" },
  CodeChef: { icon: CodeChefIcon, color: "text-amber-700 dark:text-amber-500" },
};

export default function Cv() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyEmail = async () => {
    const ok = await copyTextToClipboard(site.email);
    if (!ok) return;
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
  };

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
            <span>Resume &amp; Direct Contact</span>
          </p>
          <h2 className="section-title mt-2">Curriculum Vitae &amp; Contact</h2>
        </div>

        {/* Merged 12-Column Executive Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact & CV Actions */}
          <aside id="contact" className="lg:col-span-5 lg:sticky lg:top-28 scroll-mt-24">
            <div className="card-glass p-6 sm:p-7 space-y-6">
              {/* Availability & Local Time */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-ink-primary">
                    Get in Touch
                  </h3>
                  <LocalTime />
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Typically responds within 24 hours via email, LinkedIn, or phone.
                </p>
              </div>

              {/* Download & Printable CV Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                <DownloadCvButton
                  label="Download CV (PDF)"
                  className="btn btn-primary w-full justify-center shadow-sm"
                  iconClassName="h-4 w-4"
                  ariaLabel="Build and download latest Rajesh Biswas CV PDF"
                />
                <Link
                  href="/cv"
                  className="btn btn-outline w-full justify-center text-xs print:hidden"
                >
                  <PrinterIcon className="h-3.5 w-3.5 text-accent-primary" />
                  <span>Printable 2-Page CV</span>
                </Link>
              </div>

              {/* Click-to-Copy Email Card */}
              <div className="rounded-2xl border border-border-subtle bg-bg-tertiary/60 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-primary/10 border border-accent-primary/20 text-accent-primary">
                      <MailIcon className="h-5 w-5" />
                    </div>
                    <div className="truncate">
                      <p className="text-[11px] uppercase font-semibold tracking-wider text-ink-tertiary">
                        Primary Email
                      </p>
                      <a
                        href={`mailto:${email}`}
                        className="font-mono text-sm font-bold text-ink-primary hover:text-accent-primary transition-colors truncate block"
                      >
                        {email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="shrink-0 flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-secondary px-3 py-1.5 text-xs font-semibold text-ink-primary hover:border-accent-primary/50 transition-colors"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Copied!
                        </span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5 text-ink-secondary" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone & Location */}
              <div className="space-y-3.5 pt-1 border-t border-border-subtle">
                <div className="flex items-center gap-3 pt-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bg-tertiary text-accent-secondary border border-border-subtle">
                    <PhoneIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-tertiary">Phone / WhatsApp</p>
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="text-sm font-semibold text-ink-primary hover:text-accent-primary transition-colors"
                    >
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bg-tertiary text-accent-tertiary border border-border-subtle">
                    <MapPinIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-tertiary">Location &amp; Timezone</p>
                    <p className="text-sm font-semibold text-ink-primary">
                      {location}{" "}
                      <span className="text-xs text-ink-tertiary">(UTC+6)</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Social & Competitive Profiles */}
              <div className="pt-4 border-t border-border-subtle">
                <p className="text-[11px] uppercase font-semibold text-ink-tertiary tracking-wider mb-3">
                  Connect on Platforms
                </p>
                <div className="flex flex-wrap gap-2">
                  {site.social.map((item) => {
                    const meta = socialIcons[item.label];
                    const Icon = meta?.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-tertiary/70 px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink-primary hover:border-accent-primary/40 transition-colors"
                      >
                        {Icon && <Icon className={`h-3.5 w-3.5 ${meta.color}`} />}
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Interactive CV Explorer */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-md shadow-card">
              {/* Resume Header Strip */}
              <div className="border-b border-border-subtle bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/60 dark:from-bg-secondary dark:via-bg-tertiary/80 dark:to-bg-secondary px-6 py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-ink-primary">
                      {name}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">
                      {tagline}
                    </p>
                  </div>
                  <span className="inline-block rounded-full border border-accent-primary/25 bg-accent-primary/10 px-3 py-1 text-[11px] font-semibold text-accent-primary">
                    ATS-Optimized &amp; Verified
                  </span>
                </div>
              </div>

              {/* Tab Navigation Bar */}
              <div className="border-b border-border-subtle bg-bg-tertiary/40 px-4 py-3 sm:px-6">
                <div
                  role="tablist"
                  aria-label="Curriculum Vitae sections"
                  className="flex flex-wrap gap-1.5"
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
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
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
              <div className="p-6 sm:p-7" role="tabpanel">
                {activeTab === "overview" && (
                  <div className="animate-fade-in space-y-5">
                    <h4 className="font-display text-base font-bold text-ink-primary flex items-center gap-2">
                      <SparklesIcon className="h-4 w-4 text-accent-primary" />
                      <span>Professional Summary</span>
                    </h4>
                    <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                      {summary}
                    </p>
                    <div className="pt-4 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-center">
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
                          <CountUp
                            end={competitiveProgramming.onsiteContests}
                            suffix="+"
                          />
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
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-primary/10 border border-accent-primary/20 text-accent-primary mt-0.5">
                          <GraduationCapIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-display text-lg font-bold text-ink-primary">
                            {education.degree}
                          </h4>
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
                      <p className="text-xs uppercase font-semibold text-ink-tertiary tracking-wider mb-2.5">
                        Key Undergraduate Coursework &amp; Competencies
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
                    <h4 className="font-display text-base font-bold text-ink-primary flex items-center gap-2">
                      <AwardIcon className="h-5 w-5 text-accent-amber" />
                      <span>Competitive Programming Honors</span>
                    </h4>
                    <ul className="space-y-2.5">
                      {competitiveProgramming.awards.map((award, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 rounded-xl border border-border-subtle bg-bg-tertiary/50 p-3.5"
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                            <StarIcon className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-sm font-medium text-ink-primary leading-relaxed">
                            {award}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-1">
                      <a
                        href="#cp"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-primary hover:underline"
                      >
                        <span>
                          View full competitive programming &amp; contest record
                        </span>
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    </div>
                  </div>
                )}

                {activeTab === "certifications" && (
                  <div className="animate-fade-in space-y-4">
                    <h4 className="font-display text-base font-bold text-ink-primary flex items-center gap-2">
                      <AwardIcon className="h-5 w-5 text-accent-primary" />
                      <span>Specialized Camps &amp; Training</span>
                    </h4>
                    <div className="space-y-2.5">
                      {certifications.map((cert, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-tertiary/50 p-3.5"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-primary/10 text-accent-primary">
                            <CheckIcon className="h-4 w-4" />
                          </div>
                          <p className="text-sm font-semibold text-ink-primary">{cert}</p>
                        </div>
                      ))}
                    </div>
                    <div className="pt-1">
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
        </div>
      </div>
    </section>
  );
}
