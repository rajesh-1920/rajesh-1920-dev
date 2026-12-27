"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { activityRecords } from "@/data/activities";
import { cpStats, type CpStat } from "@/data/cpStats";
import { cv } from "@/data/cv";
import {
  categoryMeta,
  contestRecords,
  filterAndSortContests,
  groupContestsByCategory,
  MAX_PREVIEW_PER_CATEGORY,
  type ContestCategory,
  type ContestRecord,
  type ContestSortOption,
} from "@/data/contests";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  AwardIcon,
  ClockIcon,
  CloseIcon,
  CodeChefIcon,
  CodeforcesIcon,
  LeetCodeIcon,
  MapPinIcon,
  SearchIcon,
  TrophyIcon,
} from "@/components/ui/Icons";

interface LiveCfData {
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
  fetchedAt: number;
}

type CategoryFilter = "All" | ContestCategory;
type SortOption = ContestSortOption;

const CF_CACHE_KEY = "portfolio-cf-live-rajesh_1920";
const CACHE_TTL_MS = 10 * 60 * 1000;
const CATEGORY_ORDER: ContestCategory[] = ["ICPC", "IUPC", "Solo"];

const platformMeta: Record<
  string,
  {
    badge: string;
    hoverBorder: string;
    accentText: string;
    icon?: React.ComponentType<{ className?: string }>;
  }
> = {
  Codeforces: {
    badge:
      "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 ring-1 ring-inset ring-cyan-500/25",
    hoverBorder: "hover:border-cyan-500/40",
    accentText: "text-cyan-600 dark:text-cyan-400",
    icon: CodeforcesIcon,
  },
  LeetCode: {
    badge:
      "bg-orange-500/10 text-orange-700 dark:text-orange-400 ring-1 ring-inset ring-orange-500/25",
    hoverBorder: "hover:border-orange-500/40",
    accentText: "text-orange-600 dark:text-orange-400",
    icon: LeetCodeIcon,
  },
  CodeChef: {
    badge:
      "bg-amber-500/10 text-amber-700 dark:text-amber-400 ring-1 ring-inset ring-amber-500/25",
    hoverBorder: "hover:border-amber-500/40",
    accentText: "text-amber-600 dark:text-amber-400",
    icon: CodeChefIcon,
  },
  "CSES & AtCoder": {
    badge:
      "bg-violet-500/10 text-violet-700 dark:text-violet-400 ring-1 ring-inset ring-violet-500/25",
    hoverBorder: "hover:border-violet-500/40",
    accentText: "text-violet-600 dark:text-violet-400",
  },
};

const categoryDot: Record<ContestCategory, string> = {
  ICPC: "bg-cyan-400",
  IUPC: "bg-emerald-400",
  Solo: "bg-amber-400",
};

const categoryLabelColor: Record<ContestCategory, string> = {
  ICPC: "text-cyan-600 dark:text-cyan-400",
  IUPC: "text-emerald-600 dark:text-emerald-400",
  Solo: "text-amber-600 dark:text-amber-400",
};

const programmingTraining = activityRecords.filter(
  (item) =>
    item.category === "Training" &&
    (item.id === "baps-camp-2025" || item.id === "cython-bongodev-2024"),
);

function getRankBadgeClass(record: ContestRecord): string {
  if (record.isParticipationOnly) {
    return "bg-slate-200/70 text-slate-600 dark:bg-white/[0.06] dark:text-ink-tertiary";
  }
  if (record.rankLabel === "Rising Junior Award") {
    return "bg-violet-500/15 text-violet-700 dark:text-violet-400 ring-1 ring-inset ring-violet-500/30";
  }
  if (record.category === "Solo" && record.rankNumber && record.rankNumber <= 3) {
    return "bg-amber-500/15 text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/30";
  }
  if (record.category === "ICPC") {
    return "bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 ring-1 ring-inset ring-cyan-500/25";
  }
  if (record.rankNumber && record.rankNumber <= 50) {
    return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/25";
  }
  return "bg-slate-200/80 text-slate-800 dark:bg-white/[0.07] dark:text-ink-primary";
}

function titleCase(str: string): string {
  return str
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function SummaryStrip({
  icpcCount,
  iupcCount,
}: {
  icpcCount: number;
  iupcCount: number;
}) {
  return (
    <Reveal delay={40}>
      <div className="mt-8 overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/80 backdrop-blur-md shadow-card">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          <div className="px-4 sm:px-5 py-4 sm:py-5 border-r border-b lg:border-b-0 border-border-subtle">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
              Problems Solved
            </p>
            <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-ink-primary">
              {cv.competitiveProgramming.totalProblems.toLocaleString("en-US")}+
            </p>
            <p className="mt-0.5 text-xs text-ink-tertiary">Across major online judges</p>
          </div>

          <div className="px-4 sm:px-5 py-4 sm:py-5 border-b lg:border-b-0 lg:border-r border-border-subtle">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
              ICPC Regionals
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-1.5 sm:gap-2">
              <span className="font-display text-xl sm:text-2xl font-extrabold text-cyan-600 dark:text-cyan-400">
                {icpcCount}X
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] text-ink-tertiary">
                243rd &rarr; 141st &rarr;{" "}
                <strong className="text-ink-primary">114th</strong>
              </span>
            </div>
            <p className="mt-0.5 text-xs text-ink-tertiary">Asia Dhaka Regional</p>
          </div>

          <div className="px-4 sm:px-5 py-4 sm:py-5 border-r border-border-subtle">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
              National IUPCs
            </p>
            <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {iupcCount}+
            </p>
            <p className="mt-0.5 text-xs text-ink-tertiary">
              Best: <strong className="text-ink-primary">40th</strong> (KRIUPC)
            </p>
          </div>

          <div className="px-4 sm:px-5 py-4 sm:py-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-tertiary">
              Best Solo Finish
            </p>
            <p className="mt-1 font-display text-lg sm:text-2xl font-extrabold text-amber-600 dark:text-amber-400 leading-tight">
              1st Runner-up
            </p>
            <p className="mt-0.5 text-xs text-ink-tertiary">PSTU Intra-University 2025</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function OnlineJudgesGrid({
  stats,
  liveRating,
  liveMaxRating,
}: {
  stats: CpStat[];
  liveRating?: number;
  liveMaxRating?: number;
}) {
  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const meta = platformMeta[stat.platform] ?? {
          badge:
            "bg-accent-primary/10 text-accent-primary ring-1 ring-inset ring-accent-primary/25",
          hoverBorder: "hover:border-accent-primary/40",
          accentText: "text-accent-primary",
        };
        const Icon = meta.icon;
        const isLive = stat.platform === "Codeforces" && Boolean(liveRating);

        return (
          <Reveal key={stat.platform} delay={idx * 60} className="h-full">
            <article
              className={`group relative h-full rounded-2xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-sm shadow-card p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 ${meta.hoverBorder}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {Icon && <Icon className={`h-4 w-4 shrink-0 ${meta.accentText}`} />}
                    <h3 className="font-display text-sm font-bold text-ink-primary truncate">
                      {stat.platform}
                    </h3>
                  </div>

                  {stat.link ? (
                    <a
                      href={stat.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 shrink-0 text-[11px] font-semibold text-ink-tertiary hover:text-accent-primary transition-colors"
                      aria-label={`View ${stat.platform} profile`}
                    >
                      <span>Profile</span>
                      <ArrowUpRightIcon className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="rounded-md bg-bg-tertiary px-2 py-0.5 text-[10px] font-mono text-ink-tertiary">
                      Verified
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <p className="font-display text-2xl font-extrabold text-ink-primary leading-none">
                        {stat.rating}
                      </p>
                      {isLive &&
                        liveMaxRating &&
                        liveRating &&
                        liveMaxRating > liveRating && (
                          <span className="font-mono text-[11px] font-semibold text-ink-tertiary">
                            Peak {liveMaxRating}
                          </span>
                        )}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${meta.badge}`}
                        title={stat.highlight}
                      >
                        {stat.badge}
                      </span>
                      {isLive && (
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-500 dark:text-emerald-400"
                          title="Fetched live from Codeforces API"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Live
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle flex items-center justify-between text-xs text-ink-tertiary">
                {stat.problems ? (
                  <span>
                    <strong className="font-mono text-ink-primary">
                      {stat.problems}
                    </strong>{" "}
                    solved
                  </span>
                ) : (
                  <span className="font-medium text-ink-secondary">
                    {stat.footerLabel ?? "Active Profile"}
                  </span>
                )}
                <span className="font-mono">{stat.contests}</span>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

function ContestRow({
  item,
  standalone,
  teamFilter,
  onSelectTeam,
}: {
  item: ContestRecord;
  standalone: boolean;
  teamFilter: string;
  onSelectTeam: (team: string) => void;
}) {
  return (
    <article className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5 px-4 py-3.5 sm:px-5 transition-colors hover:bg-bg-tertiary/35">
      {/* Rank Badge */}
      <div className="flex items-center justify-between sm:justify-start sm:w-48 shrink-0">
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold tracking-tight whitespace-nowrap ${getRankBadgeClass(item)}`}
        >
          {item.category === "Solo" && item.rankNumber && item.rankNumber <= 3 ? (
            <AwardIcon className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <TrophyIcon className="h-3.5 w-3.5 shrink-0 opacity-80" />
          )}
          <span>{item.rankLabel}</span>
        </span>

        <span className="sm:hidden font-mono text-xs text-ink-tertiary">{item.year}</span>
      </div>

      {/* Title & Subtle Meta */}
      <div className="flex-1 min-w-0">
        <h5 className="text-sm font-semibold text-ink-primary leading-snug">
          {item.title}
        </h5>

        {(item.organizer || item.location || item.date) && (
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-ink-tertiary">
            {item.organizer && <span>{item.organizer}</span>}
            {item.location && (
              <span className="inline-flex items-center gap-1">
                <MapPinIcon className="h-3 w-3" />
                {item.location}
              </span>
            )}
            {item.date && (
              <span className="inline-flex items-center gap-1">
                <ClockIcon className="h-3 w-3" />
                {item.date}
              </span>
            )}
          </p>
        )}
      </div>

      {/* Team / Individual + Year */}
      <div className="flex items-center gap-3 shrink-0">
        {item.team ? (
          standalone ? (
            <button
              type="button"
              onClick={() => onSelectTeam(teamFilter === item.team ? "All" : item.team!)}
              className="rounded-md bg-slate-100 dark:bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-ink-secondary hover:text-accent-secondary hover:bg-accent-secondary/10 transition-colors"
              title={`Filter by ${item.team}`}
            >
              {item.team}
            </button>
          ) : (
            <Link
              href={`/contests?team=${encodeURIComponent(item.team)}`}
              className="rounded-md bg-slate-100 dark:bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-ink-secondary hover:text-accent-secondary hover:bg-accent-secondary/10 transition-colors"
              title={`View all contests with ${item.team}`}
            >
              {item.team}
            </Link>
          )
        ) : item.category === "Solo" ? (
          <span className="rounded-md bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-600 dark:text-amber-400">
            Individual
          </span>
        ) : null}

        <span className="hidden sm:inline-block w-11 text-right font-mono text-xs font-medium text-ink-tertiary">
          {item.year}
        </span>
      </div>
    </article>
  );
}

function TrainingList({ limit }: { limit?: number }) {
  const items =
    typeof limit === "number" ? programmingTraining.slice(0, limit) : programmingTraining;

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-violet-400" aria-hidden="true" />
          <h4 className="font-display text-sm font-bold text-ink-primary tracking-tight">
            Training &amp; National Camps
          </h4>
        </div>
        <Link
          href="/activities"
          className="text-xs font-semibold text-accent-primary hover:underline whitespace-nowrap"
        >
          All workshops &amp; courses &rarr;
        </Link>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-sm shadow-card divide-y divide-border-subtle">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3.5 sm:px-5"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                <AwardIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink-primary leading-snug">
                  {item.title}
                </p>
                {(item.organizer || item.venue) && (
                  <p className="text-xs text-ink-tertiary">
                    {[item.organizer, item.venue].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            </div>
            {item.dateLabel && (
              <span className="font-mono text-xs font-medium text-ink-tertiary sm:text-right pl-11 sm:pl-0">
                {item.dateLabel}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

interface CpStatsProps {
  /** When true, renders the full interactive archive page instead of the home preview. */
  standalone?: boolean;
}

export default function CpStats({ standalone = false }: CpStatsProps) {
  const [liveCf, setLiveCf] = useState<LiveCfData | null>(null);
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [year, setYear] = useState<string>("All");
  const [teamFilter, setTeamFilter] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("best-rank");

  // Read optional deep-link parameters (?category=IUPC, ?team=...) on standalone page.
  useEffect(() => {
    if (!standalone) return;
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      const teamParam = params.get("team");
      if (catParam === "ICPC" || catParam === "IUPC" || catParam === "Solo") {
        setCategory(catParam);
      }
      if (teamParam) {
        setTeamFilter(teamParam);
      }
    });
    return () => {
      active = false;
    };
  }, [standalone]);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6_000);

    const load = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(CF_CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as LiveCfData;
          if (Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
            if (!controller.signal.aborted) setLiveCf(cached);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const res = await fetch(
          "https://codeforces.com/api/user.info?handles=rajesh_1920",
          { signal: controller.signal },
        );
        if (!res.ok || !res.headers.get("content-type")?.includes("application/json")) {
          return;
        }
        const json = await res.json();
        if (json?.status !== "OK" || !Array.isArray(json.result) || !json.result[0]) {
          return;
        }
        const user = json.result[0];
        const data: LiveCfData = {
          rating: typeof user.rating === "number" ? user.rating : undefined,
          maxRating: typeof user.maxRating === "number" ? user.maxRating : undefined,
          rank: typeof user.rank === "string" ? user.rank : undefined,
          maxRank: typeof user.maxRank === "string" ? user.maxRank : undefined,
          fetchedAt: Date.now(),
        };
        try {
          sessionStorage.setItem(CF_CACHE_KEY, JSON.stringify(data));
        } catch {
          // Ignore storage errors
        }
        if (!controller.signal.aborted) setLiveCf(data);
      } catch {
        // Keep verified static stats when offline, aborted, or blocked
      } finally {
        clearTimeout(timeoutId);
      }
    };

    load();
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const hydratedStats: CpStat[] = useMemo(
    () =>
      cpStats.map((stat) => {
        if (stat.platform !== "Codeforces" || !liveCf?.rating) return stat;
        const peakNote =
          liveCf.maxRating && liveCf.maxRating > liveCf.rating
            ? `Peak ${liveCf.maxRating} (${titleCase(liveCf.maxRank ?? "")})`
            : stat.highlight;
        return {
          ...stat,
          rating: String(liveCf.rating),
          badge: liveCf.rank ? titleCase(liveCf.rank) : stat.badge,
          highlight: peakNote,
        };
      }),
    [liveCf],
  );

  const years = useMemo(
    () => Array.from(new Set(contestRecords.map((c) => c.year))).sort((a, b) => b - a),
    [],
  );

  const icpcCount = useMemo(
    () => contestRecords.filter((c) => c.category === "ICPC").length,
    [],
  );

  const iupcCount = useMemo(
    () => contestRecords.filter((c) => c.category === "IUPC").length,
    [],
  );

  const filtered = useMemo(
    () =>
      standalone
        ? filterAndSortContests(contestRecords, {
            category,
            year,
            team: teamFilter,
            query,
            sortBy,
          })
        : filterAndSortContests(contestRecords, {
            category: "All",
            year: "All",
            team: "All",
            query: "",
            sortBy: "best-rank",
          }),
    [standalone, category, year, teamFilter, query, sortBy],
  );

  const groupedCategories = useMemo(() => {
    const order = standalone && category !== "All" ? [category] : CATEGORY_ORDER;
    const limit = standalone ? undefined : MAX_PREVIEW_PER_CATEGORY;
    return groupContestsByCategory(filtered, order, limit);
  }, [standalone, category, filtered]);

  const hasActiveFilters =
    standalone &&
    (category !== "All" || year !== "All" || teamFilter !== "All" || query.trim() !== "");

  const resetFilters = () => {
    setCategory("All");
    setYear("All");
    setTeamFilter("All");
    setQuery("");
  };

  const onsiteContestsSection = (
    <div id="onsite-contests" className={standalone ? "mt-12" : "mt-14"}>
      <div
        className={`flex flex-col gap-4 mb-6 ${
          standalone ? "items-stretch" : "sm:flex-row sm:items-end sm:justify-between"
        }`}
      >
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink-primary tracking-tight">
            Onsite Contests &amp; Participations
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
            {standalone
              ? "Complete ICPC Regional, national IUPC, and solo contest records (2023\u20132026)."
              : "Top 3 highlights per category from ICPC Regionals, national IUPCs, and solo contests."}
          </p>
        </div>

        {standalone ? (
          /* Full Archive Control Bar */
          <div className="flex flex-col sm:flex-row sm:flex-wrap lg:items-center lg:justify-between gap-2.5">
            <div
              className="inline-flex w-fit max-w-full overflow-x-auto items-center gap-1 rounded-xl border border-border-subtle bg-bg-tertiary/60 p-1"
              role="group"
              aria-label="Filter contests by category"
            >
              {(["All", ...CATEGORY_ORDER] as CategoryFilter[]).map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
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

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative flex-1 sm:w-56">
                <SearchIcon className="pointer-events-none h-3.5 w-3.5 text-ink-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search contest or team..."
                  className="form-input !pl-9 !pr-8 !py-2 text-xs"
                  aria-label="Search contests"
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

              <div className="flex items-center gap-2">
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="flex-1 sm:flex-none rounded-xl border border-border-subtle bg-bg-secondary px-3 py-2 text-xs font-medium text-ink-primary outline-none transition focus:border-accent-primary/60 cursor-pointer"
                  aria-label="Filter by year"
                >
                  <option value="All">All Years</option>
                  {years.map((y) => (
                    <option key={y} value={String(y)}>
                      {y}
                    </option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="flex-1 sm:flex-none rounded-xl border border-border-subtle bg-bg-secondary px-3 py-2 text-xs font-medium text-ink-primary outline-none transition focus:border-accent-primary/60 cursor-pointer"
                  aria-label="Sort contests"
                >
                  <option value="best-rank">Best Rank</option>
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>
            </div>
          </div>
        ) : (
          <Link
            href="/contests"
            className="btn btn-primary !px-4 !py-2 text-xs self-start sm:self-auto shrink-0"
          >
            <span>See All Details</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {/* Active Filter Bar (standalone only) */}
      {hasActiveFilters && (
        <div className="mb-5 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-ink-tertiary">Active filter:</span>
          {teamFilter !== "All" && (
            <button
              type="button"
              onClick={() => setTeamFilter("All")}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent-secondary/15 text-accent-secondary px-3 py-1 font-mono font-medium hover:bg-accent-secondary/25 transition-colors"
            >
              <span>{teamFilter}</span>
              <CloseIcon className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-accent-primary hover:underline ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Grouped List View */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-bg-secondary/70 p-10 text-center">
          <p className="font-display text-base font-bold text-ink-primary">
            No matching contests found
          </p>
          <p className="mt-1 text-sm text-ink-secondary">
            Try clearing your search query or adjusting the filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn btn-primary mt-4 !py-2 text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedCategories.map((group) => {
            const meta = categoryMeta[group.key];
            return (
              <div key={group.key}>
                <div className="flex items-center justify-between gap-3 mb-2.5 px-1">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${categoryDot[group.key]}`}
                      aria-hidden="true"
                    />
                    <h4 className="font-display text-xs sm:text-sm font-bold text-ink-primary tracking-tight leading-snug">
                      {meta.fullName}
                    </h4>
                  </div>

                  {!standalone && group.hasMore ? (
                    <div className="flex items-center gap-3 shrink-0 text-xs">
                      <span className="hidden sm:inline text-ink-tertiary font-mono">
                        Top {MAX_PREVIEW_PER_CATEGORY} shown
                      </span>
                      <Link
                        href={`/contests?category=${group.key}`}
                        className="font-semibold text-accent-primary hover:underline whitespace-nowrap"
                      >
                        View all &rarr;
                      </Link>
                    </div>
                  ) : (
                    <span
                      className={`hidden sm:inline shrink-0 text-xs font-medium ${categoryLabelColor[group.key]}`}
                    >
                      {meta.label}
                    </span>
                  )}
                </div>

                <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/85 backdrop-blur-sm shadow-card divide-y divide-border-subtle">
                  {group.items.map((item) => (
                    <ContestRow
                      key={item.id}
                      item={item}
                      standalone={standalone}
                      teamFilter={teamFilter}
                      onSelectTeam={setTeamFilter}
                    />
                  ))}
                </div>
              </div>
            );
          })}

          {(!standalone || (category === "All" && !hasActiveFilters)) && (
            <TrainingList limit={standalone ? undefined : MAX_PREVIEW_PER_CATEGORY} />
          )}
        </div>
      )}
    </div>
  );

  return (
    <section
      id="cp"
      className={`relative overflow-hidden ${
        standalone ? "pt-12 pb-20 sm:pt-16" : "section-padding section-band"
      }`}
    >
      {standalone && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px] ambient-glow" />
      )}

      <div className="container-x relative">
        {standalone && (
          <div className="mb-6">
            <Link
              href="/#cp"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-accent-primary transition-colors"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to Portfolio</span>
            </Link>
          </div>
        )}

        {/* Section Header */}
        <div className="text-left">
          <p className="section-eyebrow">
            <TrophyIcon className="h-3.5 w-3.5 text-accent-amber" />
            <span>Algorithms &amp; Problem Solving</span>
          </p>
          {standalone ? (
            <h1 className="section-title mt-2">Competitive Programming Archive</h1>
          ) : (
            <h2 className="section-title mt-2">Competitive Programming &amp; Contests</h2>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-start gap-2 text-xs sm:text-sm text-ink-tertiary">
            <span>Unified judge handle</span>
            <span className="rounded-full border border-border-subtle bg-bg-secondary/85 px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-primary">
              @rajesh_1920
            </span>
          </div>
        </div>

        <SummaryStrip icpcCount={icpcCount} iupcCount={iupcCount} />

        {standalone ? (
          <>
            {onsiteContestsSection}
            <div className="mt-14">
              <div className="mb-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink-primary tracking-tight">
                  Online Judge Profiles
                </h3>
              </div>
              <OnlineJudgesGrid
                stats={hydratedStats}
                liveRating={liveCf?.rating}
                liveMaxRating={liveCf?.maxRating}
              />
            </div>
          </>
        ) : (
          <>
            <OnlineJudgesGrid
              stats={hydratedStats}
              liveRating={liveCf?.rating}
              liveMaxRating={liveCf?.maxRating}
            />
            {onsiteContestsSection}
          </>
        )}
      </div>
    </section>
  );
}
