import { siteConfig } from "@/config/site";
import { ContactButtons } from "./ContactButtons";

export function Footer() {
  return (
    <footer className="surface-deep border-t border-brass bg-deep pb-20 text-cream-on-deep sm:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="font-serif text-2xl font-medium text-cream-on-deep">
              {siteConfig.brandName}
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-cream-on-deep">
              Demonstration website for {siteConfig.projectName} in {siteConfig.city}.
              All names, unit plans, carpet areas, prices, and RERA identifiers are
              fictional sample content prepared for client preview.
            </p>
            <p className="mt-4 text-[13px] text-brass">
              Reference: {siteConfig.reraLabel}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-base font-semibold text-brass">Project</h3>
            <ul className="mt-3 space-y-2 text-[15px] text-cream-on-deep">
              <li>{siteConfig.projectName}</li>
              <li>{siteConfig.sampleLocality}</li>
              <li>{siteConfig.city}</li>
              <li>{siteConfig.emailPlaceholder}</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-base font-semibold text-brass">Enquiry</h3>
            <div className="mt-3">
              <ContactButtons compact onDark />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-cream-on-deep/30 pt-5 text-[13px] text-cream-on-deep">
          <p>
            Demo / sample content. No real property is offered for sale on this site.
          </p>
        </div>
      </div>
    </footer>
  );
}
