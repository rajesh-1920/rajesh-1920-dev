"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { cv } from "@/data/cv";
import { site } from "@/data/site";
import { copyTextToClipboard } from "@/lib/clipboard";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import { LocalTime } from "@/components/ui/LocalTime";
import {
  ArrowUpRightIcon,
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

type Tab = "overview" | "education" | "honors" | "certifications";

const tabs: { id: Tab; label: string }[] = [
  { id: "overview", label: "Summary" },
  { id: "education", label: "Education" },
  { id: "honors", label: "Honors" },
  { id: "certifications", label: "Training" },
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
        <div className="text-left">
          <p className="section-eyebrow">
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>Availability &amp; Credentials</span>
          </p>
          <h2 className="section-title mt-2">Resume &amp; Connect</h2>
        </div>

        {/* Unified 2-Column Executive Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-md shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-subtle">
            {/* Left Column: Direct Contact & Channels */}
            <aside
              id="contact"
              className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between gap-7 scroll-mt-24"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-primary">
                      Direct Contact
                    </h3>
                    <p className="text-xs text-ink-tertiary mt-0.5">
                      Open to software engineering roles &amp; collaborations
                    </p>
                  </div>
                  <LocalTime />
                </div>

                {/* Primary Email + Quick Copy */}
                <div className="rounded-2xl border border-border-subtle bg-bg-tertiary/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-primary/10 border border-accent-primary/20 text-accent-primary">
                        <MailIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase font-semibold tracking-wider text-ink-tertiary">
                          Email
                        </p>
                        <a
                          href={`mailto:${email}`}
                          className="font-mono text-xs sm:text-sm font-bold text-ink-primary hover:text-accent-primary transition-colors break-all sm:break-normal block"
                        >
                          {email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-secondary px-2.5 py-1.5 text-xs font-semibold text-ink-primary hover:border-accent-primary/50 transition-colors"
                        aria-label="Copy email address"
                      >
                        {copied ? (
                          <>
                            <CheckIcon className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-600 dark:text-emerald-400">
                              Copied
                            </span>
                          </>
                        ) : (
                          <>
                            <CopyIcon className="h-3.5 w-3.5 text-ink-secondary" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${email}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-ink-secondary hover:text-accent-primary hover:border-accent-primary/50 transition-colors"
                        aria-label="Send email"
                        title="Open in email app"
                      >
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bg-tertiary text-accent-secondary border border-border-subtle">
                      <PhoneIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase font-semibold tracking-wider text-ink-tertiary">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="text-sm font-semibold text-ink-primary hover:text-accent-primary transition-colors"
                      >
                        {phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bg-tertiary text-accent-tertiary border border-border-subtle">
                      <MapPinIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase font-semibold tracking-wider text-ink-tertiary">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-ink-primary">
                        {location}{" "}
                        <span className="text-xs font-normal text-ink-tertiary">
                          (UTC+6)
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Symmetric 2x3 / 3x2 Social Channels */}
              <div className="pt-5 border-t border-border-subtle">
                <p className="text-[11px] uppercase font-semibold text-ink-tertiary tracking-wider mb-3">
                  Profiles &amp; Socials
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                  {site.social.map((item) => {
                    const meta = socialIcons[item.label];
                    const Icon = meta?.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg-tertiary/60 px-3 py-2 text-xs font-medium text-ink-secondary hover:text-ink-primary hover:border-accent-primary/45 hover:bg-bg-tertiary transition-colors"
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          {Icon && (
                            <Icon className={`h-3.5 w-3.5 shrink-0 ${meta.color}`} />
                          )}
                          <span className="truncate">{item.label}</span>
                        </span>
                        <ArrowUpRightIcon className="h-3 w-3 shrink-0 opacity-50" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Column: Interactive Resume */}
            <div className="lg:col-span-7 flex flex-col">
              {/* Top Resume Header + Download / Print Actions */}
              <div className="p-5 sm:px-8 sm:py-6 border-b border-border-subtle bg-gradient-to-br from-emerald-50/70 via-transparent to-sky-50/50 dark:from-bg-tertiary/40 dark:via-transparent dark:to-transparent">
                <div className="flex flex-col sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-ink-primary">
                      Curriculum Vitae
                    </h3>
                    <p className="text-xs text-ink-tertiary mt-0.5 leading-snug">
                      {education.degree} &middot; PSTU (Expected{" "}
                      {education.expectedGraduation})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <DownloadCvButton
                      label="Download PDF"
                      className="btn btn-primary !px-4 !py-2 text-xs shadow-sm"
                      iconClassName="h-3.5 w-3.5"
                      ariaLabel="Build and download latest Rajesh Biswas CV PDF"
                    />
                    <Link
                      href="/cv"
                      className="btn btn-outline !px-3.5 !py-2 text-xs print:hidden"
                    >
                      <PrinterIcon className="h-3.5 w-3.5 text-accent-primary" />
                      <span>Single-Page CV</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Clean Underline Tab Bar */}
              <div className="border-b border-border-subtle px-5 sm:px-8">
                <div
                  role="tablist"
                  aria-label="Curriculum Vitae sections"
                  className="flex items-center gap-4 sm:gap-6 overflow-x-auto"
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
                        className={`relative whitespace-nowrap py-3.5 text-xs sm:text-sm font-semibold transition-colors ${
                          active
                            ? "text-accent-primary"
                            : "text-ink-tertiary hover:text-ink-primary"
                        }`}
                      >
                        {tab.label}
                        {active && (
                          <span
                            className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-accent-primary"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content Panel */}
              <div className="flex-1 p-5 sm:p-8" role="tabpanel">
                {activeTab === "overview" && (
                  <div className="animate-fade-in space-y-6">
                    <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                      {summary}
                    </p>

                    <dl className="grid grid-cols-3 divide-x divide-border-subtle rounded-2xl border border-border-subtle bg-bg-tertiary/40">
                      <div className="px-3 sm:px-5 py-3.5 text-center">
                        <dt className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
                          Problems
                        </dt>
                        <dd className="mt-1 font-display text-lg sm:text-xl font-extrabold text-accent-primary">
                          {competitiveProgramming.totalProblems.toLocaleString("en-US")}+
                        </dd>
                      </div>
                      <div className="px-3 sm:px-5 py-3.5 text-center">
                        <dt className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
                          CGPA
                        </dt>
                        <dd className="mt-1 font-display text-lg sm:text-xl font-extrabold text-accent-secondary">
                          {education.cgpa.split(" ")[0]}
                        </dd>
                      </div>
                      <div className="px-3 sm:px-5 py-3.5 text-center">
                        <dt className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
                          Semester
                        </dt>
                        <dd className="mt-1 font-display text-lg sm:text-xl font-extrabold text-ink-primary">
                          {education.semester.split(" ")[0]}
                        </dd>
                      </div>
                    </dl>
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
                          <h4 className="font-display text-base sm:text-lg font-bold text-ink-primary">
                            {education.degree}
                          </h4>
                          <p className="text-sm font-semibold text-accent-secondary">
                            {education.university}
                          </p>
                          <p className="text-xs text-ink-tertiary mt-1">
                            {education.semester} &middot; Cumulative GPA:{" "}
                            <strong className="text-ink-primary">{education.cgpa}</strong>
                          </p>
                        </div>
                      </div>

                      <span className="self-start rounded-full border border-border-strong bg-bg-tertiary px-3 py-1 text-xs font-mono font-medium text-ink-tertiary">
                        Expected {education.expectedGraduation}
                      </span>
                    </div>

                    <div className="pt-4 border-t border-border-subtle">
                      <p className="text-[11px] uppercase font-semibold text-ink-tertiary tracking-wider mb-2.5">
                        Core Coursework &amp; Foundations
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "Data Structures & Algorithms",
                          "Graph Theory",
                          "Dynamic Programming",
                          "Segment Trees",
                          "Disjoint Set Union (DSU)",
                          "Operating Systems",
                          "Database Management Systems",
                          "Object-Oriented Programming",
                          "x86-64 Systems & Assembly",
                          "Software Engineering",
                        ].map((course) => (
                          <span
                            key={course}
                            className="rounded-md border border-border-subtle bg-bg-tertiary/70 px-2.5 py-1 text-xs text-ink-secondary"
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
                    <ul className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-bg-tertiary/30 overflow-hidden">
                      {competitiveProgramming.awards.map((award, idx) => (
                        <li key={idx} className="flex items-start gap-3 px-4 py-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400">
                            <StarIcon className="h-3 w-3" />
                          </span>
                          <span className="text-xs sm:text-sm text-ink-primary leading-relaxed">
                            {award}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div>
                      <Link
                        href="/contests"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-primary hover:underline"
                      >
                        <span>View full contest record</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                )}

                {activeTab === "certifications" && (
                  <div className="animate-fade-in space-y-4">
                    <ul className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-bg-tertiary/30 overflow-hidden">
                      {certifications.map((cert, idx) => (
                        <li key={idx} className="flex items-center gap-3 px-4 py-3.5">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent-primary/10 text-accent-primary">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-ink-primary">
                            {cert}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs text-ink-tertiary">
                        <AwardIcon className="h-3.5 w-3.5 text-accent-primary" />
                        <span>Verified training &amp; camps</span>
                      </span>
                      <Link
                        href="/activities"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-primary hover:underline"
                      >
                        <span>All workshops &amp; courses</span>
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
