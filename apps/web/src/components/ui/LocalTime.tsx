"use client";

import { useEffect, useState } from "react";

import { ClockIcon } from "@/components/ui/Icons";

export function LocalTime() {
  const [time, setTime] = useState<string>("");
  const [status, setStatus] = useState<"online" | "away">("online");

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        const hour24 = Number(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Dhaka",
            hour: "2-digit",
            hour12: false,
          }).format(now),
        );
        setTime(formatted);
        setStatus(hour24 >= 9 && hour24 < 23 ? "online" : "away");
      } catch {
        setTime("UTC+6");
      }
    };

    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-tertiary/80 px-3 py-1 text-xs text-ink-secondary">
      <ClockIcon className="h-3.5 w-3.5 text-accent-primary" />
      <span className="font-mono font-semibold text-ink-primary">{time}</span>
      <span className="text-ink-tertiary">BST</span>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "online"
            ? "bg-emerald-500 dark:bg-emerald-400"
            : "bg-amber-500 dark:bg-amber-400"
        }`}
        title={status === "online" ? "Typically responsive now" : "May reply next day"}
      />
    </div>
  );
}
