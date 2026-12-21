"use client";

import { PrinterIcon } from "@/components/ui/Icons";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-white/25 transition-colors"
    >
      <PrinterIcon className="h-3.5 w-3.5" />
      <span>Print</span>
    </button>
  );
}
