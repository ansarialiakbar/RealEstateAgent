import Link from "next/link";
import { Compass, Layers, MapPin, ShieldAlert } from "lucide-react";
import { ContactButtons } from "@/components/layout/ContactButtons";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <div>
      {/* Hero section */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface-muted px-3 py-1 text-xs font-medium text-bronze-dark">
              <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{siteConfig.sampleLocality}</span>
            </p>

            <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
              {siteConfig.projectName}
            </h1>

            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted">
              A quiet demonstration apartment website built for Indian real estate
              agents. Preview a featured 3BHK layout with a planned 360° room tour
              and lightweight 3D floor plan, alongside 2BHK and 1BHK sample units.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/#residences"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-bronze px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-bronze-dark"
              >
                Explore residences
              </Link>
              <Link
                href="/#overview"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
              >
                Project overview
              </Link>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <ContactButtons />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-border bg-surface p-5 sm:p-6">
              <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-md border border-border bg-surface-muted p-6 text-center">
                <Layers className="h-8 w-8 text-bronze-dark" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-3 font-serif text-xl font-medium text-ink">
                  Featured 3BHK preview
                </p>
                <p className="mt-2 max-w-[38ch] text-sm text-ink-muted">
                  Gallery, 2D plan, 360° tour, and lightweight 3D floor plan will
                  connect here in Tasks 2–4.
                </p>
              </div>

              <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-border pt-4 text-left">
                <div>
                  <dt className="text-xs text-ink-muted">Configurations</dt>
                  <dd className="mt-1 text-sm font-semibold tabular-nums text-ink">
                    1, 2 &amp; 3 BHK
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Featured tour</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    3BHK (4 rooms)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Registration</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    Sample only
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Overview strip */}
      <section id="overview" className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6 sm:py-12">
          <div className="flex flex-col gap-2">
            <Compass className="h-5 w-5 text-bronze-dark" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-serif text-xl font-medium text-ink">
              360° room tour
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              The featured 3BHK includes four connected rooms with hotspots, loaded
              only when requested to stay fast on mobile data.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <Layers className="h-5 w-5 text-bronze-dark" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-serif text-xl font-medium text-ink">
              Lightweight 3D floor plan
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              Built directly from room-dimension JSON with simple block furniture,
              room labels, and a manual switch to the 2D plan.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <ShieldAlert className="h-5 w-5 text-bronze-dark" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-serif text-xl font-medium text-ink">
              Sample data clearly marked
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              Every listing uses fictional names, areas, prices, and sample RERA
              references. Replace them in config and data files before launch.
            </p>
          </div>
        </div>
      </section>

      {/* Residences shell (populated from src/data/listings.ts in Task 2) */}
      <section id="residences" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-medium text-ink">
              Sample residences
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm text-ink-muted">
              Home shell for the three fictional configurations at{" "}
              {siteConfig.projectName}. Full catalog, filters, and detail views
              will be added in Task 2.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Featured 3BHK Residence",
              detail: "Photos, 2D plan, 360° tour (4 rooms), and 3D floor plan",
              status: "Task 2–4",
            },
            {
              title: "Sample 2BHK Residence",
              detail: "Photos and 2D floor plan (no 3D)",
              status: "Task 2",
            },
            {
              title: "Sample 1BHK Residence",
              detail: "Photos and 2D schematic plan (no 3D)",
              status: "Task 2",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between rounded-lg border border-border bg-surface p-5"
            >
              <div>
                <p className="text-xs font-medium text-bronze-dark">
                  Sample unit · {item.status}
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </div>
              <p className="mt-5 border-t border-border pt-3 text-xs text-ink-muted">
                Listing data connects in Task 2.
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
