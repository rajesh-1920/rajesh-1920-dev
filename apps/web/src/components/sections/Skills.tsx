"use client";

import { useMemo, useState } from "react";

import { skillCategories } from "@/data/skills";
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

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Languages: CodeIcon,
  "Algorithms & Core CS": GraduationCapIcon,
  "Web & Cloud": TerminalIcon,
  "Databases & Mobile": DatabaseIcon,
  "Systems & DevOps": CpuIcon,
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

  const clearFilters = () => {
    setSelectedCategory("All");
    setQuery("");
  };

  return (
    <section id="skills" className="section-padding">
      <div className="container-x">
        <div className="text-center">
          <p className="section-eyebrow">
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>Technical Capabilities</span>
          </p>
          <h2 className="section-title mt-2">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            A comprehensive toolkit spanning competitive programming, low-level OS
            development, and modern full-stack web and mobile engineering.
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="mt-10 max-w-3xl mx-auto space-y-4">
          <div className="relative max-w-md mx-auto">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-tertiary" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${totalSkills} skills (e.g., C++, Docker, Next.js)...`}
              aria-label="Search skills"
              className="form-input !pl-10 !pr-9 !py-2.5 text-xs sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-tertiary hover:text-ink-primary"
                aria-label="Clear skill search"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              className="filter-btn text-xs font-semibold"
              aria-pressed={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
            >
              All <span className="ml-1 opacity-70 font-mono">({totalSkills})</span>
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.title}
                type="button"
                className="filter-btn text-xs font-semibold"
                aria-pressed={selectedCategory === cat.title}
                onClick={() => setSelectedCategory(cat.title)}
              >
                {cat.title}{" "}
                <span className="ml-1 opacity-70 font-mono">({cat.skills.length})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Match Summary */}
        {(query || selectedCategory !== "All") && (
          <p className="mt-5 text-center text-xs text-ink-tertiary">
            Showing <span className="font-mono text-accent-primary">{matchCount}</span>{" "}
            {matchCount === 1 ? "skill" : "skills"}
            {query ? ` matching "${query.trim()}"` : ""}
          </p>
        )}

        {/* Skills Cards Grid */}
        {displayedCategories.length === 0 ? (
          <div className="mt-10 text-center card-glass max-w-md mx-auto p-8 space-y-3">
            <p className="text-sm text-ink-secondary">
              No skills matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn btn-outline !py-1.5 !px-3.5 text-xs"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedCategories.map((cat) => {
              const Icon = categoryIcons[cat.title] || CodeIcon;

              return (
                <div
                  key={cat.title}
                  className="card-glass animate-fade-in p-6 hover:border-accent-primary/40 hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-primary/10 border border-accent-primary/20 text-accent-primary">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="font-display text-base font-bold text-ink-primary">
                          {cat.title}
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-ink-tertiary">
                        {cat.skills.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-1.5 text-xs font-mono font-medium text-ink-secondary hover:border-accent-primary/40 hover:text-ink-primary hover:bg-accent-primary/5 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
