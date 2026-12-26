import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

interface MapPlaceholderProps {
  locality: string;
}

export function MapPlaceholder({ locality }: MapPlaceholderProps) {
  return (
    <section
      aria-label="Location placeholder"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <h2 className="font-serif text-2xl font-medium text-ink">
        Location (placeholder)
      </h2>
      <p className="mt-1 text-base text-ink-muted">
        {siteConfig.projectName} · {locality} · {siteConfig.city}
      </p>

      <div className="mt-4 flex aspect-[16/7] flex-col items-center justify-center rounded-md border border-border-strong bg-surface-muted p-6 text-center">
        <MapPin className="h-7 w-7 text-brass-text" strokeWidth={1.75} aria-hidden="true" />
        <p className="mt-2 text-base font-medium text-ink">
          Map embed disabled in demo mode
        </p>
        <p className="mt-1 max-w-[46ch] text-[13px] text-ink-muted">
          No real address or third-party map tracker is loaded. Replace this block
          with a verified project map once sample data is replaced.
        </p>
      </div>
    </section>
  );
}
