"use client";

import { useEffect, useState } from "react";

interface RoleRotatorProps {
  roles: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
}

export function RoleRotator({
  roles,
  typingSpeed = 65,
  deletingSpeed = 35,
  pauseMs = 1900,
  className = "",
}: RoleRotatorProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(roles[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (roles.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 250);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentRole.slice(0, prev.length - 1)
              : currentRole.slice(0, prev.length + 1),
          );
        },
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, roles, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className={className} aria-label={roles[0] ?? ""} aria-live="off">
      <span aria-hidden="true">{text}</span>
      <span
        className="ml-0.5 inline-block h-[1em] w-[2px] align-middle bg-accent-primary animate-blink"
        aria-hidden="true"
      />
    </span>
  );
}
