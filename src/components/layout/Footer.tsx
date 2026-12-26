import { siteConfig } from "@/config/site";
import { ContactButtons } from "./ContactButtons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted pb-20 sm:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="font-serif text-xl font-medium text-ink">
              {siteConfig.brandName}
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-muted">
              Demonstration website for {siteConfig.projectName} in {siteConfig.city}.
              All names, unit plans, carpet areas, prices, and RERA identifiers are
              fictional sample content prepared for client preview.
            </p>
            <p className="mt-3 text-xs text-ink-muted">
              Reference: <span className="text-ink">{siteConfig.reraLabel}</span>
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-ink">Project</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              <li>{siteConfig.projectName}</li>
              <li>{siteConfig.sampleLocality}</li>
              <li>{siteConfig.city}</li>
              <li>{siteConfig.emailPlaceholder}</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-ink">Enquiry</h3>
            <div className="mt-3">
              <ContactButtons compact />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-5 text-xs text-ink-muted">
          <p>
            Demo / sample content. No real property is offered for sale on this site.
          </p>
        </div>
      </div>
    </footer>
  );
}
