import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Layers } from "lucide-react";
import { ContactButtons } from "@/components/layout/ContactButtons";
import { EmiCalculator } from "@/components/listings/EmiCalculator";
import { Gallery } from "@/components/listings/Gallery";
import { MapPlaceholder } from "@/components/listings/MapPlaceholder";
import { Plan2D } from "@/components/listings/Plan2D";
import { TourSection } from "@/components/tour/TourSection";
import { siteConfig } from "@/config/site";
import { getListingById, listings } from "@/data/listings";
import { formatInrShort, formatSqft } from "@/lib/format";

interface ListingDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return listings.map((listing) => ({ id: listing.id }));
}

export async function generateMetadata({
  params,
}: ListingDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const listing = getListingById(id);
  if (!listing) {
    return { title: `Not found — ${siteConfig.brandName}` };
  }
  return {
    title: `${listing.title} — ${siteConfig.projectName} (Demo)`,
    description: listing.summary,
  };
}

export default async function ListingDetailPage({
  params,
}: ListingDetailPageProps) {
  const { id } = await params;
  const listing = getListingById(id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/listings"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-deep bg-surface px-3.5 text-base font-medium text-deep transition-colors hover:bg-surface-muted"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span>All residences</span>
      </Link>

      <header className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <Gallery images={listing.images} />
        </div>

        <aside className="rounded-lg border border-border bg-surface p-5 sm:p-6 lg:col-span-5">
          <p className="text-[13px] font-medium text-brass-text">
            {listing.bhk} BHK · {listing.status} · Sample data
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
            {listing.title}
          </h1>
          <p className="mt-2 text-base text-ink-muted">
            {siteConfig.projectName} · {listing.locality}
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-border py-4">
            <div>
              <dt className="text-[13px] text-ink-muted">Guide price (sample)</dt>
              <dd className="mt-1 font-serif text-2xl font-medium tabular-nums text-ink">
                {formatInrShort(listing.priceInr)}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-muted">Carpet area</dt>
              <dd className="mt-1 font-serif text-2xl font-medium tabular-nums text-ink">
                {formatSqft(listing.carpetAreaSqft)}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-muted">Floor</dt>
              <dd className="mt-0.5 text-base font-medium text-ink">{listing.floor}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-muted">Facing</dt>
              <dd className="mt-0.5 text-base font-medium text-ink">{listing.facing}</dd>
            </div>
          </dl>

          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {listing.summary}
          </p>

          <p className="mt-4 text-[13px] text-ink-muted">
            RERA reference: <span className="text-ink">{listing.reraNumber}</span>
          </p>

          <div className="mt-5 border-t border-border pt-5">
            <ContactButtons
              message={`Hello, I am interested in ${listing.title} at ${siteConfig.projectName} (${siteConfig.city}) — sample enquiry.`}
            />
          </div>
        </aside>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <Plan2D plan={listing.floorPlan} />

          {listing.tour && <TourSection tour={listing.tour} />}

          {listing.has3dPlan && (
            <section
              aria-label="3D floor plan preview"
              className="rounded-lg border border-border bg-surface p-5"
            >
              <Layers className="h-6 w-6 text-brass-text" strokeWidth={1.75} aria-hidden="true" />
              <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                Lightweight 3D floor plan
              </h2>
              <p className="mt-1.5 text-base text-ink-muted">
                Procedural 3D plan with minimal block furniture and room labels will
                mount here on demand in Task 4.
              </p>
            </section>
          )}

          <EmiCalculator defaultPriceInr={listing.priceInr} />
          <MapPlaceholder locality={listing.locality} />
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <section className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-serif text-2xl font-medium text-ink">
              Amenities (sample)
            </h2>
            <ul className="mt-4 space-y-2.5 text-base text-ink">
              {listing.amenities.map((amenity) => (
                <li key={amenity} className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-brass-text"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-lg border border-border bg-surface-muted p-5">
            <h2 className="font-serif text-xl font-medium text-ink">
              Site visit &amp; brochure
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
              The WhatsApp-prefilled site visit form and sample brochure placeholder
              will be added in Task 5.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
