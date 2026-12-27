"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { copyTextToClipboard } from "@/lib/clipboard";
import { downloadCvPdf } from "@/lib/download";
import { useTheme } from "@/components/providers/ThemeProvider";
import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  DownloadIcon,
  GithubIcon,
  MailIcon,
  SearchIcon,
  SparklesIcon,
  TrophyIcon,
} from "@/components/ui/Icons";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  hint?: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const activeIndexRef = useRef(activeIndex);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (!copiedEmail) return;
    const id = setTimeout(() => {
      setCopiedEmail(false);
      onClose();
    }, 700);
    return () => clearTimeout(id);
  }, [copiedEmail, onClose]);

  const items = useMemo<CommandItem[]>(() => {
    const go = (hash: string) => {
      onClose();
      if (pathname === "/") {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/${hash}`);
      }
    };

    const openExternal = (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      {
        id: "nav-home",
        label: "Home",
        group: "Navigation",
        hint: "#home",
        icon: SparklesIcon,
        action: () => go("#home"),
      },
      {
        id: "nav-about",
        label: "About Me",
        group: "Navigation",
        hint: "#about",
        icon: SparklesIcon,
        action: () => go("#about"),
      },
      {
        id: "nav-experience",
        label: "Experience & Leadership",
        group: "Navigation",
        hint: "#experience",
        icon: BriefcaseIcon,
        action: () => go("#experience"),
      },
      {
        id: "nav-cp",
        label: "Competitive Programming Overview",
        group: "Navigation",
        hint: "#cp",
        icon: TrophyIcon,
        action: () => go("#cp"),
      },
      {
        id: "nav-contests",
        label: "All Onsite Contests & Details",
        group: "Navigation",
        hint: "/contests",
        icon: TrophyIcon,
        action: () => {
          onClose();
          router.push("/contests");
        },
      },
      {
        id: "nav-skills",
        label: "Skills & Technologies",
        group: "Navigation",
        hint: "#skills",
        icon: CodeIcon,
        action: () => go("#skills"),
      },
      {
        id: "nav-projects",
        label: "Featured Projects",
        group: "Navigation",
        hint: "#projects",
        icon: CodeIcon,
        action: () => go("#projects"),
      },
      {
        id: "nav-activities",
        label: "Workshops, Courses & Activities",
        group: "Navigation",
        hint: "/activities",
        icon: SparklesIcon,
        action: () => {
          onClose();
          router.push("/activities");
        },
      },
      {
        id: "nav-cv",
        label: "Resume & Connect",
        group: "Navigation",
        hint: "#cv",
        icon: DownloadIcon,
        action: () => go("#cv"),
      },
      {
        id: "nav-cv-print",
        label: "Printable Single-Page CV",
        group: "Navigation",
        hint: "/cv",
        icon: DownloadIcon,
        action: () => {
          onClose();
          router.push("/cv");
        },
      },
      {
        id: "nav-contact",
        label: "Direct Contact & Socials",
        group: "Navigation",
        hint: "#contact",
        icon: MailIcon,
        action: () => go("#contact"),
      },
      {
        id: "action-cv",
        label: "Download Latest CV (PDF)",
        group: "Quick Actions",
        hint: "PDF",
        icon: DownloadIcon,
        action: () => {
          onClose();
          void downloadCvPdf("rajesh-biswas-cv.pdf");
        },
      },
      {
        id: "action-email",
        label: copiedEmail ? "Email Copied!" : `Copy Email (${site.email})`,
        group: "Quick Actions",
        hint: "Copy",
        icon: copiedEmail ? CheckIcon : CopyIcon,
        action: async () => {
          const ok = await copyTextToClipboard(site.email);
          if (!ok) {
            onClose();
            return;
          }
          setCopiedEmail(true);
        },
      },
      {
        id: "action-theme",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        group: "Quick Actions",
        hint: theme === "dark" ? "Light" : "Dark",
        icon: SparklesIcon,
        action: () => {
          toggle();
          onClose();
        },
      },
      ...projects.flatMap((p) => {
        const entries: CommandItem[] = [
          {
            id: `project-${p.id}`,
            label: p.title,
            group: "Projects",
            hint: "GitHub",
            icon: GithubIcon,
            action: () => openExternal(p.github),
          },
        ];
        if (p.demo) {
          const demoUrl = p.demo;
          entries.push({
            id: `project-demo-${p.id}`,
            label: `${p.title.split(" — ")[0]} — Live Demo`,
            group: "Projects",
            hint: "Live Demo",
            icon: ArrowUpRightIcon,
            action: () => openExternal(demoUrl),
          });
        }
        return entries;
      }),
      ...site.social.map((s) => ({
        id: `social-${s.label}`,
        label: `Open ${s.label}`,
        group: "Social",
        hint: "External",
        icon: ArrowUpRightIcon,
        action: () => openExternal(s.href),
      })),
    ];
  }, [copiedEmail, onClose, pathname, router, theme, toggle]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint?.toLowerCase().includes(q),
    );
  }, [items, query]);

  const { groups, itemIndexMap } = useMemo(() => {
    const groupList: string[] = [];
    const indexMap = new Map<string, number>();

    filtered.forEach((item, idx) => {
      indexMap.set(item.id, idx);
      if (!groupList.includes(item.group)) {
        groupList.push(item.group);
      }
    });

    return { groups: groupList, itemIndexMap: indexMap };
  }, [filtered]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = setTimeout(() => inputRef.current?.focus(), 20);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(id);
      previousFocusRef.current?.focus();
    };
  }, [open]);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setQuery("");
        setActiveIndex(0);
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === "Enter") {
        const selected = filtered[activeIndexRef.current];
        if (!selected) return;
        e.preventDefault();
        setQuery("");
        setActiveIndex(0);
        selected.action();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-900/45 dark:bg-slate-950/70 px-4 pt-[12vh] backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong bg-bg-secondary shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3.5">
          <SearchIcon className="h-4 w-4 text-ink-tertiary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or search sections, projects, links..."
            className="w-full bg-transparent text-sm text-ink-primary outline-none placeholder:text-ink-tertiary"
          />
          <kbd className="hidden sm:inline-flex items-center rounded-md border border-border-subtle bg-bg-tertiary px-2 py-0.5 text-[10px] font-mono text-ink-tertiary">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-tertiary">
              No matching commands for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            groups.map((group) => (
              <div key={group} className="mb-2 last:mb-0">
                <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-ink-tertiary">
                  {group}
                </p>
                {filtered
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const globalIdx = itemIndexMap.get(item.id) ?? 0;
                    const isSelected = globalIdx === activeIndex;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          isSelected
                            ? "bg-accent-primary/15 text-accent-primary"
                            : "text-ink-secondary hover:bg-bg-tertiary hover:text-ink-primary"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        {item.hint && (
                          <span className="shrink-0 rounded-md border border-border-subtle bg-bg-tertiary px-1.5 py-0.5 text-[10px] font-mono text-ink-tertiary">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </div>
            ))
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-border-subtle bg-bg-tertiary/40 px-4 py-2 text-[11px] text-ink-tertiary">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-border-subtle px-1 py-0.5 font-mono text-[10px]">
                ↑↓
              </kbd>{" "}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-border-subtle px-1 py-0.5 font-mono text-[10px]">
                ↵
              </kbd>{" "}
              select
            </span>
          </div>
          <span className="font-mono text-accent-primary">Rajesh.dev</span>
        </div>
      </div>
    </div>
  );
}
