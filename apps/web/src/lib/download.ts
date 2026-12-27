import { basePath } from "@/data/site";

/**
 * Triggers a browser file download via an ephemeral anchor element so
 * behavior stays consistent across Chromium, Firefox, and Safari.
 */
export function triggerFileDownload(url: string, filename: string): void {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

/**
 * Downloads the freshly generated CV PDF (via `/api/cv` when server-hosted,
 * or the prebuilt static asset on GitHub Pages / fallback).
 */
export async function downloadCvPdf(filename = "rajesh-biswas-cv.pdf"): Promise<void> {
  if (basePath !== "") {
    triggerFileDownload(`${basePath}/rajesh-biswas-cv.pdf`, filename);
    return;
  }

  try {
    const res = await fetch("/api/cv", { cache: "no-store" });
    if (!res.ok) {
      triggerFileDownload("/rajesh-biswas-cv.pdf", filename);
      return;
    }
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    triggerFileDownload(blobUrl, filename);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5_000);
  } catch {
    triggerFileDownload(`${basePath}/rajesh-biswas-cv.pdf`, filename);
  }
}
