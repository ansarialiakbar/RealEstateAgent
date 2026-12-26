import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Listing } from "@/types/listing";

export function buildBaseMetadata(): Metadata {
  const metadataBase = siteConfig.siteUrl
    ? new URL(siteConfig.siteUrl)
    : undefined;

  return {
    metadataBase,
    title: `${siteConfig.brandName} — ${siteConfig.projectName} (Demo)`,
    description: `Fictional sample apartment presentation for ${siteConfig.projectName} in ${siteConfig.city}. Demo / sample content only.`,
    robots: siteConfig.demoMode
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: `${siteConfig.brandName} — ${siteConfig.projectName}`,
      description: `Sample residences at ${siteConfig.projectName} in ${siteConfig.city}.`,
      type: "website",
      locale: "en_IN",
    },
  };
}

/**
 * Returns Schema.org JSON-LD for the project only when demo mode is OFF.
 */
export function buildProjectJsonLd(): Record<string, unknown> | null {
  if (siteConfig.demoMode) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: siteConfig.projectName,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressCountry: "IN",
    },
  };
}

/**
 * Returns Schema.org JSON-LD for a listing only when demo mode is OFF.
 */
export function buildListingJsonLd(
  listing: Listing
): Record<string, unknown> | null {
  if (siteConfig.demoMode) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Apartment",
    name: listing.title,
    description: listing.summary,
    numberOfRooms: listing.bhk,
    floorSize: {
      "@type": "QuantitativeValue",
      value: listing.carpetAreaSqft,
      unitText: "SQFT",
    },
    offers: {
      "@type": "Offer",
      price: listing.priceInr,
      priceCurrency: "INR",
    },
  };
}
