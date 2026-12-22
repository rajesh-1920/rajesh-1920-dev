"use client";

import { useMemo, useState } from "react";

import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import {
  CloseIcon,
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  GraduationCapIcon,
  SearchIcon,
  SparklesIcon,
  TerminalIcon,
} from "@/components/ui/Icons";

interface CategoryStyle {
  icon: React.ComponentType<{ className?: string }>;
  subtitle: string;
  iconWell: string;
  iconColor: string;
  chipHover: string;
  dot: string;
}

const categoryMeta: Record<string, CategoryStyle> = {
  Languages: {
    icon: CodeIcon,
    subtitle: "Systems, competitive & application code",
    iconWell: "bg-emerald-500/10 border-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    chipHover:
      "hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300",
    dot: "bg-emerald-500 dark:bg-emerald-400",
  },
  "Algorithms & Core CS": {
    icon: GraduationCapIcon,
    subtitle: "Contest theory & CS fundamentals",
    iconWell: "bg-cyan-500/10 border-cyan-500/20",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    chipHover:
      "hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-700 dark:hover:text-cyan-300",
    dot: "bg-cyan-500 dark:bg-cyan-400",
  },
  "Web & Cloud": {
    icon: TerminalIcon,
    subtitle: "Full-stack platforms & backend APIs",
    iconWell: "bg-sky-500/10 border-sky-500/20",
    iconColor: "text-sky-600 dark:text-sky-400",
    chipHover:
      "hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-700 dark:hover:text-sky-300",
    dot: "bg-sky-500 dark:bg-sky-400",
  },
  "Databases & Mobile": {
    icon: DatabaseIcon,
    subtitle: "Data modeling & cross-platform apps",
    iconWell: "bg-amber-500/10 border-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    chipHover:
      "hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-300",
    dot: "bg-amber-500 dark:bg-amber-400",
  },
  "Systems & DevOps": {
    icon: CpuIcon,
    subtitle: "Low-level tooling, containers & CI/CD",
    iconWell: "bg-violet-500/10 border-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400",
    chipHover:
      "hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-300",
    dot: "bg-violet-500 dark:bg-violet-400",
  },
};

const shortLabels: Record<string, string> = {
  Languages: "Languages",
  "Algorithms & Core CS": "Algorithms & CS",
  "Web & Cloud": "Web & Cloud",
  "Databases & Mobile": "Data & Mobile",
  "Systems & DevOps": "Systems & DevOps",
};

const defaultStyle: CategoryStyle = {
  icon: CodeIcon,
  subtitle: "Engineering capabilities",
  iconWell: "bg-accent-primary/10 border-accent-primary/20",
  iconColor: "text-accent-primary",
  chipHover:
    "hover:border-accent-primary/40 hover:bg-accent-primary/10 hover:text-accent-primary",
  dot: "bg-accent-primary",
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const totalSkills = useMemo(
    () => skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0),
    [],
  );

  const displayedCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skillCategories
      .filter((cat) => selectedCategory === "All" || cat.title === selectedCategory)
      .map((cat) => ({
        ...cat,
        skills: q
          ? cat.skills.filter(
              (skill) =>
                skill.toLowerCase().includes(q) || cat.title.toLowerCase().includes(q),
            )
          : cat.skills,
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [selectedCategory, query]);

  const matchCount = useMemo(
    () => displayedCategories.reduce((sum, cat) => sum + cat.skills.length, 0),
    [displayedCategories],
  );

  const hasFilters = selectedCategory !== "All" || query.trim() !== "";

  const clearFilters = () => {
    setSelectedCategory("All");
    setQuery("");
  };

  return (
    <section id="skills" className="section-padding">
      <div className="container-x">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="section-eyebrow">
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>Technical Stack</span>
          </p>
          <h2 className="section-title mt-2">Skills &amp; Technologies</h2>
          <p className="mt-4 text-sm sm:text-base text-ink-secondary leading-relaxed">
            A structured toolkit spanning competitive programming, bare-metal x86-64
            systems, and production web &amp; mobile engineering.
          </p>
        </div>

        {/* Single-Row Control Bar */}
        <div className="mt-10 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-border-subtle bg-bg-tertiary/60 p-1 w-fit max-w-full"
            role="tablist"
            aria-label="Filter skills by domain"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                selectedCategory === "All"
                  ? "bg-accent-primary text-white dark:text-slate-950 shadow-sm"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              All
            </button>
            {skillCategories.map((cat) => {
              const active = selectedCategory === cat.title;
              return (
                <button
                  key={cat.title}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.title)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-accent-primary text-white dark:text-slate-950 shadow-sm"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {shortLabels[cat.title] ?? cat.title}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:max-w-xs lg:w-64 shrink-0">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-tertiary" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${totalSkills} skills...`}
              aria-label="Search skills"
              className="form-input !pl-9 !pr-8 !py-2 text-xs sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-ink-tertiary hover:text-ink-primary transition-colors"
                aria-label="Clear skill search"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Active Filter Status */}
        {hasFilters && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink-tertiary">
            <span>
              Showing <strong className="font-mono text-ink-primary">{matchCount}</strong>{" "}
              {matchCount === 1 ? "skill" : "skills"}
              {query.trim() ? ` matching “${query.trim()}”` : ""}
            </span>
            <button
              type="button"
              onClick={clearFilters}
              className="font-semibold text-accent-primary hover:underline ml-1"
            >
              Reset
            </button>
          </div>
        )}

        {/* Unified Capability Matrix */}
        {displayedCategories.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-border-subtle bg-bg-secondary/70 p-10 text-center">
            <p className="font-display text-base font-bold text-ink-primary">
              No matching skills found
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Try searching for another language, framework, or core CS topic.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn btn-primary mt-4 !py-2 text-xs"
            >
              Show All Skills
            </button>
          </div>
        ) : (
          <Reveal delay={40} className="mt-6">
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-md shadow-card divide-y divide-border-subtle">
              {displayedCategories.map((cat) => {
                const style = categoryMeta[cat.title] ?? defaultStyle;
                const Icon = style.icon;
                const q = query.trim().toLowerCase();

                return (
                  <div
                    key={cat.title}
                    className="group flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 p-5 sm:p-6 transition-colors hover:bg-bg-tertiary/35"
                  >
                    {/* Left Domain Descriptor */}
                    <div className="flex items-start gap-3.5 lg:w-72 shrink-0">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform group-hover:scale-105 ${style.iconWell}`}
                      >
                        <Icon className={`h-5 w-5 ${style.iconColor}`} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-sm sm:text-base font-bold text-ink-primary tracking-tight">
                            {cat.title}
                          </h3>
                          <span className="font-mono text-[11px] text-ink-muted">
                            {cat.skills.length}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-ink-tertiary leading-snug">
                          {style.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Right Skills Flow */}
                    <div className="flex-1 flex flex-wrap gap-2">
                      {cat.skills.map((skill) => {
                        const isMatch = q.length > 0 && skill.toLowerCase().includes(q);
                        return (
                          <span
                            key={skill}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-mono font-medium transition-all duration-150 ${
                              isMatch
                                ? "border-accent-primary/50 bg-accent-primary/10 text-accent-primary shadow-sm"
                                : `border-border-subtle bg-bg-tertiary/70 text-ink-secondary ${style.chipHover}`
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full opacity-70 ${style.dot}`}
                              aria-hidden="true"
                            />
                            <span>{skill}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        )}

        {/* Subtle Summary Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-tertiary">
          <span>
            <strong className="font-mono text-ink-primary">{totalSkills}</strong> core
            technologies across{" "}
            <strong className="font-mono text-ink-primary">
              {skillCategories.length}
            </strong>{" "}
            domains
          </span>
          <span className="hidden sm:inline text-ink-muted">•</span>
          <span>Production-tested in paid team projects &amp; onsite contests</span>
        </div>
      </div>
    </section>
  );
}
