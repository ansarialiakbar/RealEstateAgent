import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div
      role="status"
      aria-label="Demo content notice"
      className="border-b border-border bg-surface-muted text-ink"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-[13px] sm:px-6">
        <p className="flex items-center gap-2 font-medium text-ink">
          <Info className="h-4 w-4 shrink-0 text-brass-text" strokeWidth={1.75} aria-hidden="true" />
          <span>Demo / sample content — Fictional project, listings, and pricing for preview only.</span>
        </p>
      </div>
    </div>
  );
}
