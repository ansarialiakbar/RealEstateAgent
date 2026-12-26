import type { Metadata } from "next";
import { ListingFilters } from "@/components/listings/ListingFilters";
import { siteConfig } from "@/config/site";
import { listings } from "@/data/listings";

export const metadata: Metadata = {
  title: `Residences — ${siteConfig.projectName} (${siteConfig.brandName} Demo)`,
  description: `Browse fictional sample 1BHK, 2BHK, and 3BHK residences at ${siteConfig.projectName} in ${siteConfig.city}.`,
};

export default function ListingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-[65ch]">
        <p className="text-[13px] font-medium text-brass-text">
          {siteConfig.projectName} · {siteConfig.city}
        </p>
        <h1 className="mt-2 font-serif text-[36px] font-medium leading-tight text-ink sm:text-5xl">
          Sample residences
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Filter fictional configurations by BHK, budget, or carpet area. Only the
          featured 3BHK includes a four-room 360° tour and planned lightweight 3D floor plan.
        </p>
      </header>

      <div className="mt-8">
        <ListingFilters listings={listings} />
      </div>
    </div>
  );
}
