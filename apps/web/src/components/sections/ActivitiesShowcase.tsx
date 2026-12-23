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
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  Training: {
    dot: "bg-emerald-500 dark:bg-emerald-400",
    iconWell: "bg-emerald-500/10 border-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    icon: GraduationCapIcon,
  },
  Workshops: {
    dot: "bg-sky-500 dark:bg-sky-400",
    iconWell: "bg-sky-500/10 border-sky-500/20",
    iconColor: "text-sky-600 dark:text-sky-400",
    icon: SparklesIcon,
  },
  Camps: {
    dot: "bg-amber-500 dark:bg-amber-400",
    iconWell: "bg-amber-500/10 border-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    icon: AwardIcon,
  },
};

export default function ActivitiesShowcase() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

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
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[380px] ambient-glow" />

      <section className="relative pt-12 pb-20 sm:pt-16">
        <div className="container-x max-w-4xl">
          {/* Header */}
          <Reveal>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-accent-primary transition-colors mb-6"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to Portfolio</span>
            </Link>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink-primary sm:text-5xl leading-[1.1]">
              Workshops, Courses &amp;{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-600 dark:from-accent-primary dark:via-emerald-400 dark:to-accent-secondary bg-clip-text text-transparent">
                Activities
              </span>
            </h1>
          </Reveal>

          {/* Compact Single-Row Control Bar */}
          <div className="mt-8 mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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

            <div className="flex items-center gap-2 flex-1 sm:flex-initial">
              <div className="relative flex-1 sm:w-52">
                <SearchIcon className="pointer-events-none h-3.5 w-3.5 text-ink-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  aria-label="Search activities"
                  className="form-input !pl-9 !pr-8 !py-2 text-xs"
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

          {/* Grouped List */}
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-border-subtle bg-bg-secondary/70 p-10 text-center space-y-3">
              <p className="text-sm font-medium text-ink-secondary">
                No matching entries.
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn btn-outline !py-1.5 !px-3.5 text-xs"
                >
                  Reset
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-9">
              {grouped.map((group) => {
                const meta = activityCategoryMeta[group.key];
                const style = categoryStyles[group.key];
                const Icon = style.icon;

                return (
                  <div key={group.key}>
                    <div className="flex items-center gap-2.5 mb-2.5 px-1">
                      <span
                        className={`h-2 w-2 rounded-full ${style.dot}`}
                        aria-hidden="true"
                      />
                      <h2 className="font-display text-sm sm:text-base font-bold text-ink-primary tracking-tight">
                        {meta.fullName}
                      </h2>
                    </div>

                    <Reveal delay={30}>
                      <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-sm shadow-card divide-y divide-border-subtle">
                        {group.items.map((item) => {
                          const hasMeta =
                            Boolean(item.organizer) ||
                            Boolean(item.venue) ||
                            Boolean(item.presentedBy) ||
                            Boolean(item.poweredBy) ||
                            Boolean(item.details?.length);

                          return (
                            <article
                              key={item.id}
                              className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-5 py-4 transition-colors hover:bg-bg-tertiary/35"
                            >
                              {/* Icon */}
                              <div className="flex items-center justify-between sm:justify-start shrink-0">
                                <span
                                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-transform group-hover:scale-105 ${style.iconWell}`}
                                >
                                  <Icon className={`h-4 w-4 ${style.iconColor}`} />
                                </span>

                                {item.dateLabel && (
                                  <span className="sm:hidden font-mono text-xs text-ink-tertiary">
                                    {item.dateLabel}
                                  </span>
                                )}
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-semibold text-ink-primary leading-snug group-hover:text-accent-primary transition-colors">
                                  {item.title}
                                </h3>

                                {hasMeta && (
                                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-tertiary">
                                    {item.organizer && (
                                      <span className="text-ink-secondary">
                                        {item.organizer}
                                      </span>
                                    )}
                                    {item.presentedBy && (
                                      <span>
                                        Presented by{" "}
                                        <span className="text-ink-secondary font-medium">
                                          {item.presentedBy}
                                        </span>
                                      </span>
                                    )}
                                    {item.poweredBy && (
                                      <span>
                                        Powered by{" "}
                                        <span className="text-ink-secondary font-medium">
                                          {item.poweredBy}
                                        </span>
                                      </span>
                                    )}
                                    {item.venue && (
                                      <span className="inline-flex items-center gap-1">
                                        <MapPinIcon className="h-3 w-3 text-accent-secondary" />
                                        {item.venue}
                                      </span>
                                    )}
                                    {item.details?.map((detail) => (
                                      <span
                                        key={detail}
                                        className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-secondary"
                                      >
                                        <ClockIcon className="h-3 w-3 text-ink-muted" />
                                        {detail}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Date (desktop) */}
                              {item.dateLabel && (
                                <span className="hidden sm:inline-block shrink-0 rounded-lg border border-border-subtle bg-bg-tertiary/75 px-2.5 py-1 font-mono text-xs font-medium text-ink-secondary whitespace-nowrap">
                                  {item.dateLabel}
                                </span>
                              )}
                            </article>
                          );
                        })}
                      </div>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
