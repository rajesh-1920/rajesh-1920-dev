import Image from "next/image";

import { basePath, site } from "@/data/site";
import { contestRecords } from "@/data/contests";
import { cpStats } from "@/data/cpStats";
import { cv } from "@/data/cv";
import { CountUp } from "@/components/ui/CountUp";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import { Reveal } from "@/components/ui/Reveal";
import { RoleRotator } from "@/components/ui/RoleRotator";
import {
  ArrowRightIcon,
  MailIcon,
  SparklesIcon,
  TrophyIcon,
  socialIconMeta,
} from "@/components/ui/Icons";

const roles = [
  "Full-Stack Systems Developer",
  "Competitive Programmer",
  "x86-64 Kernel Hobbyist",
  "Next.js & Flutter Engineer",
];

const totalSolvedLabel = `${cv.competitiveProgramming.totalProblems.toLocaleString("en-US")}+`;
const cfStat = cpStats.find((s) => s.platform === "Codeforces");
const cfRatingNumber = Number(cfStat?.rating) || 1416;
const icpcEntries = contestRecords.filter((c) => c.category === "ICPC");
const icpcYears = icpcEntries.map((c) => c.year);
const icpcRangeLabel =
  icpcYears.length > 0
    ? `${Math.min(...icpcYears)}\u2013${Math.max(...icpcYears)}`
    : "2024\u20132026";
const bestIcpcEntry = icpcEntries.reduce(
  (best, cur) =>
    (cur.rankNumber ?? Infinity) < (best?.rankNumber ?? Infinity) ? cur : best,
  icpcEntries[0],
);

const highlightMetrics = [
  {
    end: cv.competitiveProgramming.totalProblems,
    suffix: "+",
    separator: true,
    label: "Problems Solved",
    detail: "Codeforces, LeetCode, CodeChef, CSES",
  },
  {
    end: cfRatingNumber,
    suffix: "",
    separator: false,
    label: `Codeforces ${cfStat?.badge ?? "Specialist"}`,
    detail: `${cfStat?.contests ?? "100+"} Rated Contests`,
  },
  {
    end: icpcEntries.length || 3,
    suffix: "X",
    separator: false,
    label: "ICPC Regionalist",
    detail: `Dhaka Regional ${icpcRangeLabel} (best ${bestIcpcEntry?.rankLabel.replace(/\s+Place$/, "") ?? "114th"})`,
  },
  {
    end: cv.professionalExperience.length,
    suffix: "",
    separator: false,
    label: "Production Team Projects",
    detail: "Top Contributor \u00b7 Web & Mobile",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28 lg:pt-20 lg:pb-32 ambient-glow"
    >
      {/* Background ambient decorative blurs */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-accent-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 -right-40 -z-10 h-96 w-96 rounded-full bg-accent-secondary/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left / Main text column */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-bg-secondary/85 px-4 py-1.5 text-xs font-medium text-ink-primary backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-primary" />
              </span>
              <span className="text-ink-secondary">
                Seeking Software Engineering Roles
              </span>
              <span className="text-ink-muted hidden sm:inline">•</span>
              <span className="text-accent-primary font-semibold hidden sm:inline">
                Open to Opportunities
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <p className="font-mono text-sm tracking-wider uppercase text-accent-primary font-bold">
                Hello world, I&apos;m
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink-primary leading-[1.08]">
                {site.name}
              </h1>
              <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold text-ink-secondary leading-tight min-h-[2.6em] sm:min-h-[1.45em]">
                <RoleRotator
                  roles={roles}
                  className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-600 dark:from-accent-primary dark:via-emerald-400 dark:to-accent-secondary bg-clip-text text-transparent"
                />
              </h2>
            </div>

            {/* Bio description */}
            <p className="text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed">
              Computer Science &amp; Engineering undergraduate at PSTU, three-time ICPC
              Regionalist, and Codeforces Specialist with{" "}
              <strong className="text-ink-primary font-semibold">
                {totalSolvedLabel} problems solved
              </strong>
              . I engineer robust software across the entire stack — from an x86-64
              operating system kernel in C to production school management systems as a
              top contributor.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-start gap-3 pt-2">
              <a href="#projects" className="btn btn-primary">
                <span>View Featured Projects</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>

              <DownloadCvButton
                label="Download CV"
                className="btn btn-outline"
                iconClassName="h-4 w-4 text-accent-primary"
                ariaLabel="Build and download Rajesh Biswas CV PDF"
              />

              <a href="#contact" className="btn btn-ghost border border-border-subtle">
                <MailIcon className="h-4 w-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social links */}
            <div className="pt-4 flex flex-wrap items-center justify-start gap-2.5">
              <span className="text-xs uppercase tracking-wider text-ink-tertiary font-semibold mr-1">
                Verified Handles:
              </span>
              {site.social.map((item) => {
                const meta = socialIconMeta[item.label];
                const Icon = meta?.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-secondary/70 px-3 py-1.5 text-xs text-ink-secondary transition hover:border-accent-primary/50 hover:text-ink-primary hover:-translate-y-0.5"
                    aria-label={`${item.label} profile`}
                  >
                    {Icon && <Icon className={`h-3.5 w-3.5 ${meta.color}`} />}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right / Visual column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Outer decorative gradient aura */}
              <div
                className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-accent-primary/40 via-accent-secondary/30 to-accent-tertiary/20 blur-xl opacity-75"
                aria-hidden="true"
              />

              {/* Main Photo Card */}
              <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-bg-secondary p-3 shadow-2xl">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-bg-tertiary">
                  <Image
                    src={`${basePath}/images/profile-picture.jpg`}
                    alt={`${site.name} - Competitive Programmer & Full-Stack Developer`}
                    fill
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 380px, 100vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent opacity-60" />

                  {/* Handle chip */}
                  <div className="absolute bottom-3 right-3 rounded-xl border border-white/10 bg-slate-950/80 px-3 py-1 text-xs font-mono text-emerald-400 backdrop-blur-md">
                    @rajesh_1920
                  </div>
                </div>

                {/* Floating Achievement Badge 1 */}
                <div className="absolute -top-2 right-2 sm:-top-3 sm:-right-3 rounded-2xl border border-border-strong bg-bg-secondary/95 px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-card-hover backdrop-blur-md flex items-center gap-2 transition-transform hover:scale-105">
                  <TrophyIcon className="h-4 w-4 text-accent-amber" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-ink-tertiary tracking-wider">
                      ICPC Regionalist
                    </p>
                    <p className="text-xs font-bold text-ink-primary">{icpcRangeLabel}</p>
                  </div>
                </div>

                {/* Floating Achievement Badge 2 */}
                <div className="absolute -bottom-2 left-2 sm:-bottom-3 sm:-left-3 rounded-2xl border border-border-strong bg-bg-secondary/95 px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-card-hover backdrop-blur-md flex items-center gap-2 transition-transform hover:scale-105">
                  <SparklesIcon className="h-4 w-4 text-accent-primary" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-ink-tertiary tracking-wider">
                      Codeforces
                    </p>
                    <p className="text-xs font-bold text-accent-primary">
                      {cfStat?.badge ?? "Specialist"} ({cfStat?.rating ?? "1416"})
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Proof Metrics Bar */}
        <Reveal delay={100} className="mt-14 lg:mt-16">
          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-md shadow-card">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {highlightMetrics.map((metric, idx) => {
                const borderClasses = [
                  "border-r border-b lg:border-b-0 border-border-subtle",
                  "border-b lg:border-b-0 lg:border-r border-border-subtle",
                  "border-r border-border-subtle",
                  "",
                ][idx];

                return (
                  <div
                    key={metric.label}
                    className={`px-3 sm:px-5 py-4 sm:py-6 text-center transition-colors hover:bg-bg-tertiary/40 ${borderClasses ?? ""}`}
                  >
                    <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-accent-primary tracking-tight">
                      <CountUp
                        end={metric.end}
                        suffix={metric.suffix}
                        separator={metric.separator}
                      />
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink-primary">
                      {metric.label}
                    </p>
                    <p className="text-xs text-ink-tertiary mt-0.5">{metric.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
