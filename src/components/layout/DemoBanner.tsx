import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div
      role="status"
      aria-label="Demo content notice"
      className="border-b border-border bg-surface-muted text-ink"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
        <p className="flex items-center gap-2 font-medium text-ink">
          <Info className="h-3.5 w-3.5 shrink-0 text-bronze-dark" strokeWidth={1.75} aria-hidden="true" />
          <span>Demo / sample content — Fictional project, listings, and pricing for preview only.</span>
        </p>
      </div>
    </div>
  );
}
