"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="animate-fade-in fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-2xl border border-border-strong bg-bg-secondary/95 text-accent-primary shadow-card-hover backdrop-blur-xl hover:border-accent-primary/60 hover:bg-bg-tertiary hover:scale-105 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-accent-primary/50"
      aria-label="Back to top"
    >
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
}
