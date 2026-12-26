"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Listing } from "@/types/listing";
import { formatInrShort } from "@/lib/format";
import { ListingCard } from "./ListingCard";

interface ListingFiltersProps {
  listings: readonly Listing[];
}

const BHK_OPTIONS: readonly (0 | 1 | 2 | 3)[] = [0, 1, 2, 3];
const MAX_BUDGET_OPTIONS = [
  { label: "Any budget", value: 0 },
  { label: "Up to ₹80 L", value: 8_000_000 },
  { label: "Up to ₹1.25 Cr", value: 12_500_000 },
  { label: "Up to ₹2 Cr", value: 20_000_000 },
] as const;

const MIN_AREA_OPTIONS = [
  { label: "Any area", value: 0 },
  { label: "500+ sq. ft.", value: 500 },
  { label: "800+ sq. ft.", value: 800 },
  { label: "1,100+ sq. ft.", value: 1100 },
] as const;

export function ListingFilters({ listings }: ListingFiltersProps) {
  const [bhk, setBhk] = useState<0 | 1 | 2 | 3>(0);
  const [maxBudget, setMaxBudget] = useState<number>(0);
  const [minArea, setMinArea] = useState<number>(0);

  const filtered = useMemo(() => {
    return listings.filter((item) => {
      if (bhk !== 0 && item.bhk !== bhk) return false;
      if (maxBudget > 0 && item.priceInr > maxBudget) return false;
      if (minArea > 0 && item.carpetAreaSqft < minArea) return false;
      return true;
    });
  }, [listings, bhk, maxBudget, minArea]);

  const hasActiveFilters = bhk !== 0 || maxBudget !== 0 || minArea !== 0;

  function resetFilters() {
    setBhk(0);
    setMaxBudget(0);
    setMinArea(0);
  }

  return (
    <div>
      <section
        aria-label="Filter residences"
        className="rounded-lg border border-border bg-surface p-4 sm:p-5"
      >
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <span className="block text-[13px] font-medium text-ink-muted">
              Configuration (BHK)
            </span>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filter by BHK">
              {BHK_OPTIONS.map((opt) => {
                const active = bhk === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setBhk(opt)}
                    className={`min-h-[44px] rounded-md border px-3.5 text-sm font-medium transition-colors ${
                      active
                        ? "border-deep bg-deep text-cream-on-deep"
                        : "border-border-strong bg-surface text-ink hover:bg-surface-muted"
                    }`}
                  >
                    {opt === 0 ? "All" : `${opt} BHK`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-budget" className="block text-[13px] font-medium text-ink-muted">
              Max budget (sample)
            </label>
            <select
              id="filter-budget"
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="mt-2 min-h-[44px] w-full rounded-md border border-border-strong bg-surface px-3 text-base text-ink"
            >
              {MAX_BUDGET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-area" className="block text-[13px] font-medium text-ink-muted">
              Min carpet area
            </label>
            <select
              id="filter-area"
              value={minArea}
              onChange={(e) => setMinArea(Number(e.target.value))}
              className="mt-2 min-h-[44px] w-full rounded-md border border-border-strong bg-surface px-3 text-base text-ink"
            >
              {MIN_AREA_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-1">
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              aria-label="Reset filters"
              className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors ${
                hasActiveFilters
                  ? "border-deep bg-surface text-deep hover:bg-surface-muted"
                  : "cursor-not-allowed border-border-strong bg-surface-muted text-ink-muted"
              }`}
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="mt-4 border-t border-border pt-3 text-[13px] text-ink-muted">
          Showing{" "}
          <span className="font-semibold tabular-nums text-ink">{filtered.length}</span>{" "}
          of{" "}
          <span className="font-semibold tabular-nums text-ink">{listings.length}</span>{" "}
          sample residences
          {maxBudget > 0 ? ` · max ${formatInrShort(maxBudget)}` : ""}
          {minArea > 0 ? ` · min ${minArea} sq. ft.` : ""}
        </p>
      </section>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-lg border border-border bg-surface p-8 text-center">
          <h2 className="font-serif text-2xl font-medium text-ink">
            No sample units match those filters
          </h2>
          <p className="mt-2 text-base text-ink-muted">
            Adjust the budget, carpet area, or BHK filter to see available fictional listings.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-brass px-5 py-2.5 text-base font-medium text-deep transition-colors hover:bg-brass-hover"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
