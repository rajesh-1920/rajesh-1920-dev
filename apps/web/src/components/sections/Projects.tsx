"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import {
  projectCategoryLabels,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CodeIcon,
  CpuIcon,
  FileTextIcon,
  GitForkIcon,
  GithubIcon,
  GlobeIcon,
  SearchIcon,
  SparklesIcon,
  StarIcon,
  TrophyIcon,
} from "@/components/ui/Icons";

type Filter = "all" | ProjectCategory;

interface RepoMeta {
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
}

const GH_CACHE_KEY = "portfolio-gh-repos-rajesh-1920";
const CACHE_TTL_MS = 10 * 60 * 1000;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "systems", label: "Systems" },
];

const categoryBadge: Record<ProjectCategory, string> = {
  systems:
    "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 ring-1 ring-inset ring-cyan-500/25",
  web: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/25",
  mobile:
    "bg-amber-500/10 text-amber-700 dark:text-amber-400 ring-1 ring-inset ring-amber-500/25",
};

const projectVisualMeta: Record<
  string,
  {
    headerBg: string;
    accentLine: string;
    codeTag: string;
    icon: React.ComponentType<{ className?: string }>;
    iconColor: string;
  }
> = {
  paperhub: {
    headerBg:
      "bg-gradient-to-br from-emerald-50 via-teal-50/60 to-white dark:from-emerald-950/35 dark:via-slate-900 dark:to-bg-secondary",
    accentLine: "from-emerald-500/70 via-teal-400/50 to-transparent",
    codeTag: "node · rbac platform",
    icon: FileTextIcon,
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  contestmate: {
    headerBg:
      "bg-gradient-to-br from-amber-50 via-orange-50/60 to-white dark:from-amber-950/35 dark:via-slate-900 dark:to-bg-secondary",
    accentLine: "from-amber-500/70 via-orange-400/50 to-transparent",
    codeTag: "flutter · mobile utility",
    icon: TrophyIcon,
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  "maze-run": {
    headerBg:
      "bg-gradient-to-br from-violet-50 via-sky-50/60 to-white dark:from-violet-950/35 dark:via-slate-900 dark:to-bg-secondary",
    accentLine: "from-violet-500/70 via-cyan-400/50 to-transparent",
    codeTag: "c++ · pathfinding engine",
    icon: CodeIcon,
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  novaos: {
    headerBg:
      "bg-gradient-to-br from-cyan-50 via-sky-50/60 to-white dark:from-cyan-950/35 dark:via-slate-900 dark:to-bg-secondary",
    accentLine: "from-cyan-500/70 via-sky-400/50 to-transparent",
    codeTag: "x86-64 · bare-metal kernel",
    icon: CpuIcon,
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
};

/** Split `"Name — Subtitle"` into structured pieces without dropping fallback titles. */
function splitProjectTitle(title: string): { name: string; subtitle: string | null } {
  const sep = " \u2014 ";
  const idx = title.indexOf(sep);
  if (idx === -1) return { name: title, subtitle: null };
  return {
    name: title.slice(0, idx),
    subtitle: title.slice(idx + sep.length),
  };
}

function getRepoName(githubUrl: string): string {
  const parts = githubUrl.replace(/\/$/, "").split("/");
  return (parts[parts.length - 1] ?? "").toLowerCase();
}

function formatHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function formatUpdated(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return "";
  }
}

/** Compact live deployment indicator badge. */
function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/25">
      <span
        className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"
        aria-hidden="true"
      />
      <span>Live</span>
    </span>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Filter>("all");
  const [query, setQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [repoStats, setRepoStats] = useState<Record<string, RepoMeta>>({});
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6_000);

    const loadRepos = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(GH_CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            fetchedAt: number;
            map: Record<string, RepoMeta>;
          };
          if (Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
            if (!controller.signal.aborted) setRepoStats(cached.map);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const res = await fetch(
          "https://api.github.com/users/rajesh-1920/repos?per_page=100&sort=updated",
          { signal: controller.signal },
        );
        if (!res.ok || !res.headers.get("content-type")?.includes("application/json")) {
          return;
        }
        const list = (await res.json()) as Array<{
          name?: string;
          stargazers_count?: number;
          forks_count?: number;
          language?: string | null;
          pushed_at?: string;
        }>;
        if (!Array.isArray(list)) return;

        const map: Record<string, RepoMeta> = {};
        for (const repo of list) {
          if (!repo.name) continue;
          map[repo.name.toLowerCase()] = {
            stars: repo.stargazers_count ?? 0,
            forks: repo.forks_count ?? 0,
            language: repo.language ?? null,
            pushedAt: repo.pushed_at ?? "",
          };
        }

        try {
          sessionStorage.setItem(
            GH_CACHE_KEY,
            JSON.stringify({ fetchedAt: Date.now(), map }),
          );
        } catch {
          // Ignore storage errors
        }
        if (!controller.signal.aborted) setRepoStats(map);
      } catch {
        // Silently degrade when offline, aborted, or rate-limited
      } finally {
        clearTimeout(timeoutId);
      }
    };

    loadRepos();
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => modalCloseBtnRef.current?.focus(), 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [selectedProject]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (active !== "all" && p.category !== active) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.highlights.some((h) => h.toLowerCase().includes(q)) ||
        (p.demo ? p.demo.toLowerCase().includes(q) || "live demo".includes(q) : false)
      );
    });
  }, [active, query]);

  const hasFilters = active !== "all" || query.trim() !== "";

  const selectedMeta = selectedProject
    ? repoStats[getRepoName(selectedProject.github)]
    : undefined;

  const selectedVisual = selectedProject
    ? projectVisualMeta[selectedProject.id]
    : undefined;

  const selectedTitle = selectedProject ? splitProjectTitle(selectedProject.title) : null;

  return (
    <section id="projects" className="section-padding section-band">
      <div className="container-x">
        {/* Header */}
        <div className="text-left">
          <p className="section-eyebrow">
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>Selected Engineering Work</span>
          </p>
          <h2 className="section-title mt-2">Featured Projects</h2>
        </div>

        {/* Single-Row Control Bar */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="inline-flex w-fit max-w-full overflow-x-auto items-center gap-1 rounded-xl border border-border-subtle bg-bg-tertiary/60 p-1"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map((filter) => {
              const isActive = active === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(filter.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-accent-primary text-white dark:text-slate-950 shadow-sm"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-tertiary" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or tech..."
              aria-label="Search projects"
              className="form-input !pl-9 !pr-8 !py-2 text-xs sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-ink-tertiary hover:text-ink-primary transition-colors"
                aria-label="Clear project search"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        {visible.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-border-subtle bg-bg-secondary/70 p-10 text-center">
            <p className="font-display text-base font-bold text-ink-primary">
              No projects matched &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Try another keyword or reset the active category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActive("all");
                setQuery("");
              }}
              className="btn btn-primary mt-4 !py-2 text-xs"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visible.map((project, idx) => {
              const meta = repoStats[getRepoName(project.github)];
              const visual = projectVisualMeta[project.id] ?? projectVisualMeta.paperhub;
              const VisualIcon = visual.icon;
              const indexLabel = String(idx + 1).padStart(2, "0");
              const { name, subtitle } = splitProjectTitle(project.title);

              return (
                <Reveal key={project.id} delay={idx * 70} className="h-full">
                  <article className="card-glass group relative h-full overflow-hidden p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-accent-primary/40">
                    {/* Subtle Top Accent Line */}
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${visual.accentLine}`}
                    />

                    <div>
                      {/* Top Header Row: Icon + Category + Live Status + Metrics */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-tertiary/70">
                            <VisualIcon className={`h-4 w-4 ${visual.iconColor}`} />
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${categoryBadge[project.category]}`}
                          >
                            {projectCategoryLabels[project.category]}
                          </span>
                          {project.demo && <LiveBadge />}
                        </div>

                        <div className="flex items-center gap-3 text-[11px] font-mono text-ink-tertiary shrink-0">
                          {meta && (
                            <>
                              <span
                                className="inline-flex items-center gap-1"
                                title="GitHub Stars"
                              >
                                <StarIcon className="h-3.5 w-3.5 text-accent-amber" />
                                {meta.stars}
                              </span>
                              <span
                                className="inline-flex items-center gap-1"
                                title="GitHub Forks"
                              >
                                <GitForkIcon className="h-3.5 w-3.5" />
                                {meta.forks}
                              </span>
                            </>
                          )}
                          <span className="font-bold text-ink-muted">{indexLabel}</span>
                        </div>
                      </div>

                      {/* Title & Subtitle */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="group/title block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary/50 rounded-md"
                      >
                        <h3 className="font-display text-xl font-bold text-ink-primary leading-snug group-hover:text-accent-primary group-hover/title:underline underline-offset-4 decoration-accent-primary/40 transition-colors">
                          {name}
                        </h3>
                        {subtitle && (
                          <p className="mt-0.5 text-xs font-medium text-ink-tertiary">
                            {subtitle}
                          </p>
                        )}
                      </button>

                      {/* Description */}
                      <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Footer: Tech Stack + Actions */}
                    <div className="mt-6 pt-4 border-t border-border-subtle space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-border-subtle bg-bg-tertiary/70 px-2 py-0.5 text-[11px] font-mono text-ink-tertiary"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary !px-3.5 !py-1.5 text-xs"
                            aria-label={`Open live demo for ${name}`}
                          >
                            <span>Live Demo</span>
                            <ArrowUpRightIcon className="h-3.5 w-3.5" />
                          </a>
                        )}

                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline !px-3.5 !py-1.5 text-xs"
                          aria-label={`View ${name} repository on GitHub`}
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="btn btn-ghost !px-3 !py-1.5 text-xs ml-auto"
                        >
                          Details &rarr;
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* GitHub Archive Link */}
        {!hasFilters && (
          <div className="mt-10 text-center">
            <a
              href="https://github.com/rajesh-1920?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg-secondary/80 px-5 py-2.5 text-xs font-semibold text-ink-primary hover:border-accent-primary/50 hover:text-accent-primary transition-all shadow-sm"
            >
              <GithubIcon className="h-4 w-4" />
              <span>Browse All Repositories on GitHub</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 dark:bg-slate-950/75 p-4 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88dvh] flex flex-col rounded-3xl border border-border-strong bg-bg-secondary shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Accent Header */}
            <div
              className={`relative shrink-0 px-6 sm:px-8 pt-6 pb-5 border-b border-border-subtle ${
                selectedVisual?.headerBg ?? "bg-bg-tertiary/40"
              }`}
            >
              {selectedVisual && (
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${selectedVisual.accentLine}`}
                />
              )}

              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${categoryBadge[selectedProject.category]}`}
                    >
                      {projectCategoryLabels[selectedProject.category]}
                    </span>
                    {selectedProject.demo && <LiveBadge />}
                    {selectedVisual && (
                      <span className="font-mono text-[11px] text-ink-tertiary">
                        {selectedVisual.codeTag}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3
                      id="project-modal-title"
                      className="font-display text-xl sm:text-2xl font-bold text-ink-primary leading-snug"
                    >
                      {selectedTitle?.name ?? selectedProject.title}
                    </h3>
                    {selectedTitle?.subtitle && (
                      <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                        {selectedTitle.subtitle}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  ref={modalCloseBtnRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-ink-secondary hover:text-ink-primary hover:border-accent-primary/40 transition-colors"
                  aria-label="Close project details"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              {(selectedMeta || selectedProject.demo) && (
                <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border-subtle bg-bg-tertiary/60 px-4 py-2.5 text-xs font-mono text-ink-secondary">
                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
                    >
                      <GlobeIcon className="h-3.5 w-3.5" />
                      <span>{formatHost(selectedProject.demo)}</span>
                      <ArrowUpRightIcon className="h-3 w-3" />
                    </a>
                  )}
                  {selectedMeta && (
                    <>
                      <span className="inline-flex items-center gap-1.5">
                        <StarIcon className="h-3.5 w-3.5 text-accent-amber" />
                        {selectedMeta.stars} stars
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <GitForkIcon className="h-3.5 w-3.5 text-accent-secondary" />
                        {selectedMeta.forks} forks
                      </span>
                      {selectedMeta.language && (
                        <span className="text-accent-primary font-semibold">
                          {selectedMeta.language}
                        </span>
                      )}
                      {selectedMeta.pushedAt && (
                        <span className="text-ink-tertiary sm:ml-auto">
                          Updated {formatUpdated(selectedMeta.pushedAt)}
                        </span>
                      )}
                    </>
                  )}
                </div>
              )}

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-ink-tertiary mb-2">
                  Overview
                </h4>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-ink-tertiary mb-3">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-primary"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent-primary/10 text-accent-primary">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-ink-tertiary mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-1 text-xs font-mono text-ink-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="btn btn-ghost text-xs"
                >
                  Close
                </button>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline text-xs"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>View on GitHub</span>
                </a>
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary text-xs"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
