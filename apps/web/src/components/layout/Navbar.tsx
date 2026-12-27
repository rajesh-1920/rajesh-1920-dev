"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import { BriefcaseIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/ui/Icons";

const CommandPalette = dynamic(
  () => import("@/components/ui/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false },
);

interface NavItem {
  href: string;
  label: string;
  isRoute?: boolean;
}

const navLinks: NavItem[] = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#cp", label: "CP & Contests" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "/activities", label: "Activities", isRoute: true },
  { href: "#cv", label: "Resume" },
];

const HOME_SECTIONS = ["home", "about", "experience", "cp", "skills", "projects", "cv"];

function isNavItemActive(
  item: NavItem,
  isHome: boolean,
  pathname: string | null,
  activeSection: string,
): boolean {
  if (item.isRoute) return Boolean(pathname?.startsWith(item.href));
  if (item.href === "#cp") {
    return (
      (isHome && activeSection === "cp") || Boolean(pathname?.startsWith("/contests"))
    );
  }
  if (item.href === "#cv") {
    return (isHome && activeSection === "cv") || Boolean(pathname?.startsWith("/cv"));
  }
  return isHome && activeSection === item.href.slice(1);
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);

  const resolveHref = (href: string, isRoute?: boolean) => {
    if (isRoute) return href;
    return isHome ? href : `/${href}`;
  };

  useEffect(() => {
    let rafId = 0;
    const sectionElements = isHome
      ? HOME_SECTIONS.map((id) => ({
          id,
          el: document.getElementById(id),
        }))
      : [];

    const update = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > 20;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (!isHome) return;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection((prev) => (prev === "cv" ? prev : "cv"));
        return;
      }

      const scrollPosition = window.scrollY + 140;
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const entry = sectionElements[i];
        if (entry.el && entry.el.offsetTop <= scrollPosition) {
          setActiveSection((prev) => (prev === entry.id ? prev : entry.id));
          break;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileMenuOpen(false);
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border-subtle bg-bg-primary/85 backdrop-blur-xl shadow-sm"
            : "border-b border-transparent bg-bg-primary/60 backdrop-blur-md"
        }`}
      >
        <div className="container-x flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <Link
              href={isHome ? "#home" : "/"}
              className="group flex items-center gap-2 whitespace-nowrap font-display text-xl font-extrabold tracking-tight"
              aria-label="Rajesh Biswas - home"
              onClick={closeMenu}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-primary/10 border border-accent-primary/20 text-accent-primary font-mono text-base transition-transform group-hover:scale-105">
                &gt;_
              </span>
              <span>
                Rajesh
                <span className="text-accent-primary">.dev</span>
              </span>
            </Link>

            {/* Availability pill (desktop) */}
            <div className="hidden xl:inline-flex items-center gap-2 rounded-full border border-emerald-600/20 dark:border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              Available for Roles
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full border border-border-subtle bg-bg-secondary/70 px-2 xl:px-3 py-1.5 backdrop-blur-md"
          >
            {navLinks.map((item) => {
              const isActive = isNavItemActive(item, isHome, pathname, activeSection);
              const href = resolveHref(item.href, item.isRoute);
              const className = `whitespace-nowrap rounded-full px-2.5 xl:px-3 py-1.5 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-accent-primary text-white dark:text-slate-950 font-bold shadow-sm"
                  : "text-ink-secondary hover:text-ink-primary hover:bg-bg-tertiary"
              }`;

              return item.isRoute ? (
                <Link key={item.href} href={href} className={className}>
                  {item.label}
                </Link>
              ) : (
                <a key={item.href} href={href} className={className}>
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-secondary/80 px-3 py-2 text-xs text-ink-secondary hover:border-accent-primary/40 hover:text-ink-primary transition-all"
              aria-label="Open command palette (Ctrl+K)"
              title="Quick jump & actions (Ctrl+K)"
            >
              <SearchIcon className="h-3.5 w-3.5" />
              <kbd className="hidden md:inline-block font-mono text-[10px] text-ink-tertiary">
                ⌘K
              </kbd>
            </button>

            <DownloadCvButton
              label="CV"
              className="btn btn-outline !px-3.5 !py-2 text-xs font-medium"
              iconClassName="h-3.5 w-3.5 text-accent-primary"
              ariaLabel="Build and download Rajesh Biswas CV"
            />

            <a
              href={resolveHref("#contact")}
              className="btn btn-primary whitespace-nowrap !px-3.5 xl:!px-4 !py-2 text-xs"
              aria-label="Hire Rajesh"
            >
              <BriefcaseIcon className="h-3.5 w-3.5" />
              <span>Hire me</span>
            </a>

            <ThemeToggle />
          </div>

          {/* Mobile Menu Trigger & Theme Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="sm:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary/80 text-ink-secondary hover:border-accent-primary/40 hover:text-ink-primary"
              aria-label="Open quick search"
            >
              <SearchIcon className="h-4 w-4" />
            </button>
            <ThemeToggle />
            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary/80 text-ink-primary hover:border-accent-primary/40 focus:outline-none focus:ring-2 focus:ring-accent-primary/30"
              aria-label={
                mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-b border-border-subtle bg-bg-primary/95 backdrop-blur-2xl animate-fade-in"
          >
            <div className="container-x py-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-tertiary">
                  Menu Navigation
                </span>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 dark:border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                  Available for Roles
                </div>
              </div>

              <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
                {navLinks.map((item) => {
                  const isActive = isNavItemActive(item, isHome, pathname, activeSection);
                  const href = resolveHref(item.href, item.isRoute);
                  const className = `flex items-center rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-accent-primary/50 bg-accent-primary/10 text-accent-primary font-bold"
                      : "border-border-subtle bg-bg-secondary/60 text-ink-secondary hover:border-accent-primary/40 hover:text-ink-primary"
                  }`;

                  return item.isRoute ? (
                    <Link
                      key={item.href}
                      href={href}
                      onClick={closeMenu}
                      className={className}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      key={item.href}
                      href={href}
                      onClick={closeMenu}
                      className={className}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <DownloadCvButton
                  label="Download CV (PDF)"
                  className="btn btn-outline w-full justify-center"
                  iconClassName="h-4 w-4 text-accent-primary"
                  onAfterClick={closeMenu}
                />
                <a
                  href={resolveHref("#contact")}
                  onClick={closeMenu}
                  className="btn btn-primary w-full justify-center"
                >
                  <BriefcaseIcon className="h-4 w-4" />
                  Contact / Hire Me
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {paletteOpen && (
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      )}
    </>
  );
}
