"use client";

import { useState } from "react";

import { basePath } from "@/data/site";
import { DownloadIcon } from "@/components/ui/Icons";

interface DownloadCvButtonProps {
  label?: string;
  className?: string;
  iconClassName?: string;
  ariaLabel?: string;
  onAfterClick?: () => void;
}

function triggerDownload(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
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
      // On GitHub Pages static exports, /api/cv is not hosted; download the freshly built static PDF.
      if (basePath !== "") {
        triggerDownload(`${basePath}/rajesh-biswas-cv.pdf`, "rajesh-biswas-cv.pdf");
        onAfterClick?.();
        return;
      }

      // Build the latest CV PDF on demand from src/data/*.ts via /api/cv.
      const res = await fetch("/api/cv", { cache: "no-store" });
      if (!res.ok) {
        triggerDownload("/rajesh-biswas-cv.pdf", "rajesh-biswas-cv.pdf");
        onAfterClick?.();
        return;
      }

      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      triggerDownload(blobUrl, "rajesh-biswas-cv.pdf");
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5_000);
      onAfterClick?.();
    } catch {
      triggerDownload(`${basePath}/rajesh-biswas-cv.pdf`, "rajesh-biswas-cv.pdf");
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
