import Link from "next/link";
import { ArrowRight, Compass, Layers, MapPin, ShieldAlert } from "lucide-react";
import { ContactButtons } from "@/components/layout/ContactButtons";
import { ListingCard } from "@/components/listings/ListingCard";
import { Tower3DSection } from "@/components/three/Tower3DSection";
import { siteConfig } from "@/config/site";
import { listings } from "@/data/listings";
import { formatInrShort, formatSqft } from "@/lib/format";
import { buildProjectJsonLd } from "@/lib/seo";

export default function HomePage() {
  const featured = listings[0];
  const heroImage = featured?.images[0];
  const jsonLd = buildProjectJsonLd();

  return (
    <div>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {/* Dark green hero band */}
      <section className="surface-deep border-b border-brass bg-deep text-cream-on-deep">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-md border border-brass bg-deep px-3 py-1.5 text-[13px] font-medium text-brass">
              <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{siteConfig.sampleLocality}</span>
            </p>

            <h1 className="mt-5 font-serif text-[36px] font-medium leading-[1.1] text-cream-on-deep sm:text-5xl lg:text-[56px]">
              {siteConfig.projectName}
            </h1>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-cream-on-deep">
              A sample apartment website built for Indian real estate agents.
              Preview the featured 3BHK with a four-room 360° tour and planned
              lightweight 3D floor plan, alongside 2BHK and 1BHK homes.
            </p>

            {featured && (
              <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-cream-on-deep/30 py-4">
                <div>
                  <dt className="text-[13px] text-brass">Featured</dt>
                  <dd className="mt-1 font-serif text-2xl font-medium tabular-nums text-cream-on-deep sm:text-3xl">
                    {featured.bhk} BHK
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-brass">Guide price</dt>
                  <dd className="mt-1 font-serif text-2xl font-medium tabular-nums text-cream-on-deep sm:text-3xl">
                    {formatInrShort(featured.priceInr)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-brass">Carpet area</dt>
                  <dd className="mt-1 text-base font-semibold tabular-nums text-cream-on-deep sm:text-lg">
                    {formatSqft(featured.carpetAreaSqft)}
                  </dd>
                </div>
              </dl>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/listings/sample-3bhk"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-brass px-5 py-2.5 text-base font-medium text-deep transition-colors hover:bg-brass-hover"
              >
                <span>Open featured 3BHK</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link
                href="/listings"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-cream-on-deep bg-deep px-5 py-2.5 text-base font-medium text-cream-on-deep transition-colors hover:bg-surface hover:text-deep"
              >
                Browse all homes
              </Link>
            </div>

            <div className="mt-6 pt-2">
              <ContactButtons onDark />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-brass bg-surface p-3 sm:p-4">
              {heroImage && (
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={800}
                  height={500}
                  className="aspect-[16/11] w-full rounded-md border border-border object-cover"
                />
              )}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[13px] text-ink-muted">
                <span>Featured 3BHK — placeholder illustration</span>
                <span className="font-medium text-brass-text">
                  4-room 360° tour ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light overview strip */}
      <section id="overview" className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6 sm:py-14">
          <div className="flex flex-col gap-2.5">
            <Compass className="h-6 w-6 text-brass-text" strokeWidth={1.6} aria-hidden="true" />
            <h2 className="font-serif text-2xl font-medium text-ink">
              360° room tour
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              The featured 3BHK includes four connected rooms with hotspots, loaded
              only when requested to stay fast on mobile data.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <Layers className="h-6 w-6 text-brass-text" strokeWidth={1.6} aria-hidden="true" />
            <h2 className="font-serif text-2xl font-medium text-ink">
              Lightweight 3D floor plan
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              Built directly from room-dimension JSON with simple block furniture,
              room labels, and a manual switch to the 2D plan.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <ShieldAlert className="h-6 w-6 text-brass-text" strokeWidth={1.6} aria-hidden="true" />
            <h2 className="font-serif text-2xl font-medium text-ink">
              Sample data clearly marked
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              Every listing uses fictional names, areas, prices, and sample RERA
              references. Replace them in config and data files before launch.
            </p>
          </div>
        </div>
      </section>

      {/* Light residences section */}
      <section id="residences" className="bg-bg">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13px] font-medium text-brass-text">
                {siteConfig.projectName} · {siteConfig.city}
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-ink sm:text-4xl">
                Sample residences
              </h2>
              <p className="mt-2 max-w-[60ch] text-base text-ink-muted">
                Three fictional configurations. All prices, areas, and floor plans
                are sample data for demonstration.
              </p>
            </div>
            <Link
              href="/listings"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-deep bg-surface px-4 text-base font-medium text-deep transition-colors hover:bg-surface-muted"
            >
              Filter all units
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* Optional 3D tower exterior */}
      <Tower3DSection />

      {/* Mid-page dark green feature band */}
      <section className="surface-deep border-t border-brass bg-deep text-cream-on-deep">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-[13px] font-medium text-brass">
              Featured 3BHK experience
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-cream-on-deep sm:text-4xl">
              Step inside the four-room 360° tour
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-cream-on-deep">
              Walk through the living room, kitchen, master bedroom, and balcony
              using local CC0 placeholder panoramas. Includes solid high-contrast
              controls, hotspot navigation, and a flat simple-view fallback.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/listings/sample-3bhk#tour-360"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-brass px-5 py-3 text-base font-medium text-deep transition-colors hover:bg-brass-hover"
            >
              <Compass className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Open 360° tour</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
