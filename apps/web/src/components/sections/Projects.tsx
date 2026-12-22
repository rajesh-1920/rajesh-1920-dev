"use client";

import { useEffect, useMemo, useState } from "react";

import {
  projectCategoryLabels,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  GitForkIcon,
  GithubIcon,
  SearchIcon,
  SparklesIcon,
  StarIcon,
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

const filters: Filter[] = ["all", "systems", "web", "mobile"];

const categoryColors: Record<ProjectCategory, string> = {
  systems: "border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400",
  web: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  mobile: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
};

function getRepoName(githubUrl: string): string {
  const parts = githubUrl.replace(/\/$/, "").split("/");
  return (parts[parts.length - 1] ?? "").toLowerCase();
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

export default function Projects() {
  const [active, setActive] = useState<Filter>("all");
  const [query, setQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [repoStats, setRepoStats] = useState<Record<string, RepoMeta>>({});

  useEffect(() => {
    let cancelled = false;

    const loadRepos = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(GH_CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            fetchedAt: number;
            map: Record<string, RepoMeta>;
          };
          if (Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
            if (!cancelled) setRepoStats(cached.map);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const res = await fetch(
          "https://api.github.com/users/rajesh-1920/repos?per_page=100&sort=updated",
        );
        if (!res.ok) return;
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
        if (!cancelled) setRepoStats(map);
      } catch {
        // Silently degrade when offline / rate-limited
      }
    };

    loadRepos();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: projects.length,
      systems: 0,
      web: 0,
      mobile: 0,
    };
    for (const p of projects) c[p.category]++;
    return c;
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (active !== "all" && p.category !== active) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [active, query]);

  const selectedMeta = selectedProject
    ? repoStats[getRepoName(selectedProject.github)]
    : undefined;

  return (
    <section id="projects" className="section-padding section-band">
      <div className="container-x">
        <div className="text-center">
          <p className="section-eyebrow">
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>Engineering Showcase</span>
          </p>
          <h2 className="section-title mt-2">Featured Projects</h2>
          <p className="section-subtitle">
            Exploring systems programming, full-stack web platforms, and mobile utilities.
            Each project is backed by public source code on GitHub.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mt-10 max-w-3xl mx-auto space-y-4">
          <div className="relative max-w-md mx-auto">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-tertiary" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects by name or tech (e.g., Flutter, C, Docker)..."
              aria-label="Search projects"
              className="form-input !pl-10 !pr-9 !py-2.5 text-xs sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-tertiary hover:text-ink-primary"
                aria-label="Clear project search"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className="filter-btn text-xs font-semibold"
                aria-pressed={active === filter}
                onClick={() => setActive(filter)}
              >
                {filter === "all" ? "All Projects" : projectCategoryLabels[filter]}{" "}
                <span className="ml-1 opacity-70 font-mono">({counts[filter]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        {visible.length === 0 ? (
          <div className="mt-12 max-w-md mx-auto card-glass p-8 text-center space-y-3">
            <p className="text-sm text-ink-secondary">
              No projects matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActive("all");
                setQuery("");
              }}
              className="btn btn-outline !py-1.5 !px-3.5 text-xs"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {visible.map((project) => {
              const badgeStyle = categoryColors[project.category];
              const meta = repoStats[getRepoName(project.github)];

              return (
                <article
                  key={project.id}
                  className="card-glass animate-fade-in flex flex-col justify-between p-6 hover:border-accent-primary/40 hover:-translate-y-0.5 group transition-all duration-300"
                >
                  <div>
                    {/* Top tags */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${badgeStyle}`}
                      >
                        {projectCategoryLabels[project.category]}
                      </span>
                      <div className="flex items-center gap-2">
                        {meta && (
                          <span
                            className="inline-flex items-center gap-2 text-[11px] font-mono text-ink-tertiary"
                            title="Live GitHub repository metrics"
                          >
                            <span className="inline-flex items-center gap-0.5">
                              <StarIcon className="h-3 w-3 text-accent-amber" />
                              {meta.stars}
                            </span>
                            <span className="inline-flex items-center gap-0.5">
                              <GitForkIcon className="h-3 w-3" />
                              {meta.forks}
                            </span>
                          </span>
                        )}
                        {project.featured && (
                          <span className="flex items-center gap-1 text-[11px] font-semibold text-accent-amber">
                            <SparklesIcon className="h-3.5 w-3.5" />
                            <span>Featured</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left font-display text-lg font-bold text-ink-primary group-hover:text-accent-primary transition-colors"
                    >
                      {project.title}
                    </button>

                    {/* Description */}
                    <p className="mt-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    {project.highlights && project.highlights.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-border-subtle space-y-1.5">
                        {project.highlights.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs text-ink-secondary"
                          >
                            <CheckIcon className="h-3 w-3 text-accent-primary shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech stack */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-border-subtle bg-bg-tertiary px-2 py-0.5 text-[11px] font-mono text-ink-tertiary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline !px-3 !py-1.5 text-xs font-medium"
                        aria-label={`View ${project.title} repository on GitHub`}
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn btn-ghost !px-3 !py-1.5 text-xs font-medium border border-border-subtle"
                      >
                        Details
                      </button>
                    </div>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary !px-3 !py-1.5 text-xs"
                        aria-label={`Open live demonstration for ${project.title}`}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 dark:bg-slate-950/75 p-4 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border border-border-strong bg-bg-secondary p-6 sm:p-8 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${categoryColors[selectedProject.category]}`}
                >
                  {projectCategoryLabels[selectedProject.category]}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-ink-primary"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-tertiary text-ink-secondary hover:text-ink-primary hover:border-accent-primary/40"
                aria-label="Close project details"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {selectedMeta && (
              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border-subtle bg-bg-tertiary/60 px-4 py-2.5 text-xs font-mono text-ink-secondary">
                <span className="inline-flex items-center gap-1">
                  <StarIcon className="h-3.5 w-3.5 text-accent-amber" />
                  {selectedMeta.stars} stars
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitForkIcon className="h-3.5 w-3.5 text-accent-secondary" />
                  {selectedMeta.forks} forks
                </span>
                {selectedMeta.language && (
                  <span className="text-accent-primary">{selectedMeta.language}</span>
                )}
                {selectedMeta.pushedAt && (
                  <span className="text-ink-tertiary ml-auto">
                    Updated {formatUpdated(selectedMeta.pushedAt)}
                  </span>
                )}
              </div>
            )}

            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {selectedProject.description}
            </p>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-tertiary mb-3">
                Key Engineering Highlights
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-ink-primary"
                  >
                    <CheckIcon className="h-4 w-4 text-accent-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-tertiary mb-2.5">
                Tech Stack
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

            <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-end gap-3">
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
      )}
    </section>
  );
}
