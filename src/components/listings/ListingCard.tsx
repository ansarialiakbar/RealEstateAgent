import Link from "next/link";
import { ArrowRight, Layers, Maximize2 } from "lucide-react";
import type { Listing } from "@/types/listing";
import { formatInrShort, formatSqft } from "@/lib/format";

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const cover = listing.images[0];

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <Link
        href={`/listings/${listing.id}`}
        className="group block overflow-hidden border-b border-border bg-surface-muted"
      >
        {cover && (
          <img
            src={cover.src}
            alt={cover.alt}
            width={800}
            height={500}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-opacity duration-200 group-hover:opacity-90"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-bronze-dark">
            {listing.bhk} BHK · {listing.status}
          </span>
          {listing.has3dPlan && (
            <span className="inline-flex items-center gap-1 rounded-md border border-border-strong bg-surface-muted px-2 py-0.5 font-medium text-ink">
              <Layers className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>3D &amp; 360° planned</span>
            </span>
          )}
        </div>

        <h3 className="mt-2 font-serif text-xl font-medium text-ink">
          <Link
            href={`/listings/${listing.id}`}
            className="hover:text-bronze-dark"
          >
            {listing.title}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
          {listing.locality}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
          <div>
            <dt className="text-xs text-ink-muted">Guide price (sample)</dt>
            <dd className="mt-0.5 font-semibold tabular-nums text-ink">
              {formatInrShort(listing.priceInr)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Carpet area</dt>
            <dd className="mt-0.5 inline-flex items-center gap-1 font-semibold tabular-nums text-ink">
              <Maximize2 className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
              <span>{formatSqft(listing.carpetAreaSqft)}</span>
            </dd>
          </div>
        </dl>

        <div className="mt-5 pt-1">
          <Link
            href={`/listings/${listing.id}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            <span>View residence</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
