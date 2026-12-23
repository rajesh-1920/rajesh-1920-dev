"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import {
  activityCategoryMeta,
  activityRecords,
  type ActivityCategory,
} from "@/data/activities";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowRightIcon,
  AwardIcon,
  ClockIcon,
  CloseIcon,
  GraduationCapIcon,
  MapPinIcon,
  SearchIcon,
  SparklesIcon,
} from "@/components/ui/Icons";

type CategoryFilter = "All" | ActivityCategory;
type SortOption = "newest" | "oldest";

const CATEGORY_ORDER: ActivityCategory[] = ["Training", "Workshops", "Camps"];

const categoryStyles: Record<
  ActivityCategory,
  {
    dot: string;
    iconWell: string;
    iconColor: string;
    badge: string;
    labelColor: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  Training: {
    dot: "bg-emerald-500 dark:bg-emerald-400",
    iconWell: "bg-emerald-500/10 border-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/25",
    labelColor: "text-emerald-600 dark:text-emerald-400",
    icon: GraduationCapIcon,
  },
  Workshops: {
    dot: "bg-sky-500 dark:bg-sky-400",
    iconWell: "bg-sky-500/10 border-sky-500/20",
    iconColor: "text-sky-600 dark:text-sky-400",
    badge:
      "bg-sky-500/10 text-sky-700 dark:text-sky-400 ring-1 ring-inset ring-sky-500/25",
    labelColor: "text-sky-600 dark:text-sky-400",
    icon: SparklesIcon,
  },
  Camps: {
    dot: "bg-amber-500 dark:bg-amber-400",
    iconWell: "bg-amber-500/10 border-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge:
      "bg-amber-500/10 text-amber-700 dark:text-amber-400 ring-1 ring-inset ring-amber-500/25",
    labelColor: "text-amber-600 dark:text-amber-400",
    icon: AwardIcon,
  },
};

export default function ActivitiesShowcase() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const counts = useMemo(
    () => ({
      Training: activityRecords.filter((a) => a.category === "Training").length,
      Workshops: activityRecords.filter((a) => a.category === "Workshops").length,
      Camps: activityRecords.filter((a) => a.category === "Camps").length,
    }),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = activityRecords.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.category,
        item.organizer ?? "",
        item.venue ?? "",
        item.presentedBy ?? "",
        item.poweredBy ?? "",
        item.badge ?? "",
        item.dateLabel ?? "",
        ...(item.details ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      const aYear = a.year ?? (sortBy === "newest" ? 0 : 9999);
      const bYear = b.year ?? (sortBy === "newest" ? 0 : 9999);
      if (sortBy === "oldest") return aYear - bYear;
      return bYear - aYear;
    });
  }, [category, query, sortBy]);

  const grouped = useMemo(() => {
    if (category !== "All") {
      return [{ key: category, items: filtered }];
    }
    return CATEGORY_ORDER.map((cat) => ({
      key: cat,
      items: filtered.filter((item) => item.category === cat),
    })).filter((g) => g.items.length > 0);
  }, [category, filtered]);

  const hasFilters = category !== "All" || query.trim() !== "";

  const resetFilters = () => {
    setCategory("All");
    setQuery("");
  };

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px] ambient-glow" />

      {/* Header */}
      <section className="relative pt-12 pb-8 sm:pt-16 sm:pb-10">
        <div className="container-x max-w-5xl">
          <Reveal>
            <div className="flex items-center justify-between gap-4 mb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-accent-primary transition-colors"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Back to Portfolio</span>
              </Link>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-tertiary">
                <GraduationCapIcon className="h-3.5 w-3.5 text-accent-primary" />
                <span>Continuous Learning</span>
              </span>
            </div>

            <div className="max-w-2xl">
              <p className="section-eyebrow">
                <SparklesIcon className="h-3.5 w-3.5" />
                <span>Beyond the Classroom</span>
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink-primary sm:text-5xl leading-[1.1]">
                Workshops, Courses &amp;{" "}
                <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-600 dark:from-accent-primary dark:via-emerald-400 dark:to-accent-secondary bg-clip-text text-transparent">
                  Activities
                </span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-ink-secondary leading-relaxed">
                A curated log of programming camps, technical training, career &amp; AI
                workshops, summits, and scouting activities shaping my engineering and
                leadership journey.
              </p>
            </div>

            {/* Compact Single-Strip Category Summary */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/80 backdrop-blur-md shadow-card">
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle">
                <button
                  type="button"
                  onClick={() =>
                    setCategory(category === "Training" ? "All" : "Training")
                  }
                  className="px-5 py-4 sm:py-5 text-left transition-colors hover:bg-bg-tertiary/40"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
                    Training &amp; Courses
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                      {counts.Training}
                    </span>
                    <span className="text-xs text-ink-tertiary">
                      Camps, mobile &amp; fundamentals
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setCategory(category === "Workshops" ? "All" : "Workshops")
                  }
                  className="px-5 py-4 sm:py-5 text-left transition-colors hover:bg-bg-tertiary/40"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
                    Workshops &amp; Summits
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-extrabold text-sky-600 dark:text-sky-400">
                      {counts.Workshops}
                    </span>
                    <span className="text-xs text-ink-tertiary">
                      AI, career &amp; tech events
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setCategory(category === "Camps" ? "All" : "Camps")}
                  className="px-5 py-4 sm:py-5 text-left transition-colors hover:bg-bg-tertiary/40"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
                    Camps &amp; Scouting
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                      {counts.Camps}
                    </span>
                    <span className="text-xs text-ink-tertiary">
                      Leadership &amp; teamwork
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Controls & List Content */}
      <section className="pb-20">
        <div className="container-x max-w-5xl">
          {/* Single-Row Control Bar */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="inline-flex w-fit items-center gap-1 rounded-xl border border-border-subtle bg-bg-tertiary/60 p-1"
              role="tablist"
              aria-label="Filter activities by category"
            >
              {(["All", ...CATEGORY_ORDER] as CategoryFilter[]).map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-accent-primary text-white dark:text-slate-950 shadow-sm"
                        : "text-ink-secondary hover:text-ink-primary"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 flex-1 sm:flex-initial">
              <div className="relative flex-1 sm:w-56">
                <SearchIcon className="pointer-events-none h-3.5 w-3.5 text-ink-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search event or organizer..."
                  aria-label="Search activities"
                  className="form-input !pl-9 !pr-8 !py-2 text-xs sm:text-sm"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-ink-tertiary hover:text-ink-primary transition-colors"
                    aria-label="Clear search"
                  >
                    <CloseIcon className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort activities"
                className="rounded-xl border border-border-subtle bg-bg-secondary px-3 py-2 text-xs font-medium text-ink-primary outline-none transition focus:border-accent-primary/60 cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>
          </div>

          {hasFilters && (
            <div className="mb-5 flex items-center gap-2 text-xs text-ink-tertiary">
              <span>
                Showing{" "}
                <strong className="font-mono text-ink-primary">{filtered.length}</strong>{" "}
                {filtered.length === 1 ? "entry" : "entries"}
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-accent-primary hover:underline ml-1"
              >
                Reset
              </button>
            </div>
          )}

          {/* Grouped List View */}
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-border-subtle bg-bg-secondary/70 p-10 text-center">
              <p className="font-display text-base font-bold text-ink-primary">
                No matching activities found
              </p>
              <p className="mt-1 text-sm text-ink-secondary">
                Try clearing your search or switching category filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn btn-primary mt-4 !py-2 text-xs"
              >
                Show All Activities
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {grouped.map((group) => {
                const meta = activityCategoryMeta[group.key];
                const style = categoryStyles[group.key];
                const Icon = style.icon;

                return (
                  <section key={group.key} aria-label={meta.fullName}>
                    {/* Category Header */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 mb-3 px-1">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`h-2 w-2 rounded-full ${style.dot}`}
                            aria-hidden="true"
                          />
                          <h2 className="font-display text-base sm:text-lg font-bold text-ink-primary tracking-tight">
                            {meta.fullName}
                          </h2>
                        </div>
                        <p className="mt-0.5 pl-[18px] text-xs text-ink-tertiary">
                          {meta.description}
                        </p>
                      </div>
                      <span
                        className={`hidden sm:inline text-xs font-medium ${style.labelColor}`}
                      >
                        {meta.label}
                      </span>
                    </div>

                    {/* Hairline-Divided List */}
                    <Reveal delay={40}>
                      <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-sm shadow-card divide-y divide-border-subtle">
                        {group.items.map((item) => (
                          <article
                            key={item.id}
                            className="group flex flex-col sm:flex-row sm:items-start gap-3.5 sm:gap-5 px-5 py-4 sm:py-5 transition-colors hover:bg-bg-tertiary/35"
                          >
                            {/* Icon Well */}
                            <div className="flex items-center justify-between sm:justify-start shrink-0">
                              <span
                                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-transform group-hover:scale-105 ${style.iconWell}`}
                              >
                                <Icon className={`h-5 w-5 ${style.iconColor}`} />
                              </span>

                              {/* Date on mobile */}
                              {item.dateLabel && (
                                <span className="sm:hidden rounded-lg border border-border-subtle bg-bg-tertiary px-2.5 py-1 font-mono text-xs font-medium text-ink-secondary">
                                  {item.dateLabel}
                                </span>
                              )}
                            </div>

                            {/* Body */}
                            <div className="flex-1 min-w-0 space-y-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-display text-sm sm:text-base font-bold text-ink-primary leading-snug group-hover:text-accent-primary transition-colors">
                                  {item.title}
                                </h3>
                                {item.badge && (
                                  <span
                                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${style.badge}`}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </div>

                              {/* Meta Chips */}
                              {(item.organizer ||
                                item.venue ||
                                item.presentedBy ||
                                item.poweredBy ||
                                item.details) && (
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-tertiary">
                                  {item.organizer && (
                                    <span className="text-ink-secondary font-medium">
                                      {item.organizer}
                                    </span>
                                  )}
                                  {item.presentedBy && (
                                    <span>
                                      Presented by:{" "}
                                      <strong className="font-medium text-ink-secondary">
                                        {item.presentedBy}
                                      </strong>
                                    </span>
                                  )}
                                  {item.poweredBy && (
                                    <span>
                                      Powered by:{" "}
                                      <strong className="font-medium text-ink-secondary">
                                        {item.poweredBy}
                                      </strong>
                                    </span>
                                  )}
                                  {item.venue && (
                                    <span className="inline-flex items-center gap-1">
                                      <MapPinIcon className="h-3.5 w-3.5 text-accent-secondary" />
                                      {item.venue}
                                    </span>
                                  )}
                                  {item.details?.map((detail) => (
                                    <span
                                      key={detail}
                                      className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-bg-tertiary/70 px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                                    >
                                      <ClockIcon className="h-3 w-3 text-ink-tertiary" />
                                      {detail}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Date on desktop */}
                            <div className="hidden sm:flex shrink-0 items-center justify-end sm:min-w-[84px] pt-0.5">
                              {item.dateLabel ? (
                                <span className="rounded-lg border border-border-subtle bg-bg-tertiary/80 px-2.5 py-1 font-mono text-xs font-medium text-ink-secondary whitespace-nowrap">
                                  {item.dateLabel}
                                </span>
                              ) : (
                                <span className="text-xs text-ink-muted">&mdash;</span>
                              )}
                            </div>
                          </article>
                        ))}
                      </div>
                    </Reveal>
                  </section>
                );
              })}
            </div>
          )}

          {/* Bottom Cross-Links */}
          <div className="mt-14 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-ink-secondary">
              Explore my competitive programming record, projects, or printable CV.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link href="/#cp" className="btn btn-outline !py-2 text-xs">
                CP &amp; Contests
              </Link>
              <Link href="/#cv" className="btn btn-outline !py-2 text-xs">
                View CV
              </Link>
              <Link href="/#projects" className="btn btn-primary !py-2 text-xs">
                <span>Projects</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
