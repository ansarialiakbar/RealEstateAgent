import { FileDown } from "lucide-react";

interface BrochureButtonProps {
  listingTitle: string;
}

export function BrochureButton({ listingTitle }: BrochureButtonProps) {
  return (
    <section
      aria-label="Sample brochure download"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <h2 className="font-serif text-xl font-medium text-ink">
        Brochure (placeholder)
      </h2>
      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
        One-page fictional PDF brochure covering sample configurations for{" "}
        {listingTitle}. Replace the file in{" "}
        <code className="font-mono text-[13px] text-ink">
          public/brochures/
        </code>{" "}
        before launch.
      </p>

      <a
        href="/brochures/sample-heights-brochure.pdf"
        download="sample-heights-brochure.pdf"
        className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-deep bg-surface px-4 text-base font-medium text-deep transition-colors hover:bg-surface-muted"
      >
        <FileDown className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span>Download sample PDF</span>
      </a>
    </section>
  );
}
