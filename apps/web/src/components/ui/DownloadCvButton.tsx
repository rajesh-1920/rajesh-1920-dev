"use client";

import { useState } from "react";

import { downloadCvPdf } from "@/lib/download";
import { DownloadIcon } from "@/components/ui/Icons";

interface DownloadCvButtonProps {
  label?: string;
  className?: string;
  iconClassName?: string;
  ariaLabel?: string;
  onAfterClick?: () => void;
}

export function DownloadCvButton({
  label = "Download CV",
  className = "btn btn-outline",
  iconClassName = "h-4 w-4 text-accent-primary",
  ariaLabel = "Build and download latest Rajesh Biswas CV PDF",
  onAfterClick,
}: DownloadCvButtonProps) {
  const [building, setBuilding] = useState(false);

  const handleClick = async () => {
    if (building) return;
    setBuilding(true);

    try {
      await downloadCvPdf("rajesh-biswas-cv.pdf");
      onAfterClick?.();
    } finally {
      setBuilding(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={building}
      className={`${className} disabled:opacity-70`}
      aria-label={ariaLabel}
    >
      {building ? (
        <svg
          className="h-3.5 w-3.5 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      ) : (
        <DownloadIcon className={iconClassName} />
      )}
      <span>{building ? "Building..." : label}</span>
    </button>
  );
}
