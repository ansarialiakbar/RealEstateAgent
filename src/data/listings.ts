import type { Listing } from "../types/listing";
import sample3bhkPlan from "./floorplans/sample-3bhk.json";
import sample2bhkPlan from "./floorplans/sample-2bhk.json";
import sample1bhkPlan from "./floorplans/sample-1bhk.json";

export const listings: readonly Listing[] = [
  {
    id: "sample-3bhk",
    title: "3BHK Corner Residence (Sample)",
    priceInr: 18500000,
    carpetAreaSqft: 1240,
    bhk: 3,
    floor: "12th of 18 (sample)",
    facing: "East",
    status: "Available",
    has3dPlan: true,
    summary:
      "Fictional featured three-bedroom layout with a wide living-dining room, attached balcony, and dedicated utility kitchen. Includes a planned 360° tour and lightweight 3D floor plan.",
    amenities: [
      "Covered parking (sample)",
      "Lift access",
      "Rainwater harvesting",
      "Solar common lighting",
      "Intercom & entry lobby",
      "Children's play court",
    ],
    locality: "Sector 00, Demo Nagar (fictional)",
    reraNumber: "SAMPLE-RERA-000001 (fictional)",
    images: [
      {
        src: "/images/sample-3bhk-living.svg",
        alt: "Architectural illustration of the fictional 3BHK living room",
        caption: "Living & dining zone — placeholder illustration",
      },
      {
        src: "/images/sample-3bhk-bedroom.svg",
        alt: "Architectural illustration of the fictional 3BHK master bedroom",
        caption: "Master bedroom — placeholder illustration",
      },
      {
        src: "/images/sample-3bhk-kitchen.svg",
        alt: "Architectural illustration of the fictional 3BHK kitchen",
        caption: "Kitchen layout — placeholder illustration",
      },
    ],
    floorPlan: sample3bhkPlan as Listing["floorPlan"],
  },
  {
    id: "sample-2bhk",
    title: "2BHK Courtyard Residence (Sample)",
    priceInr: 11800000,
    carpetAreaSqft: 860,
    bhk: 2,
    floor: "7th of 18 (sample)",
    facing: "North-East",
    status: "Few Left",
    has3dPlan: false,
    summary:
      "Fictional two-bedroom home designed for compact family living. Presented with placeholder gallery illustrations and an interactive 2D floor plan (no 3D view).",
    amenities: [
      "Covered parking (sample)",
      "Lift access",
      "Cross-ventilated balcony",
      "Power backup (common areas)",
      "Rainwater harvesting",
    ],
    locality: "Sector 00, Demo Nagar (fictional)",
    reraNumber: "SAMPLE-RERA-000002 (fictional)",
    images: [
      {
        src: "/images/sample-2bhk-living.svg",
        alt: "Architectural illustration of the fictional 2BHK living room",
        caption: "Living room — placeholder illustration",
      },
      {
        src: "/images/sample-2bhk-bedroom.svg",
        alt: "Architectural illustration of the fictional 2BHK bedroom",
        caption: "Bedroom — placeholder illustration",
      },
    ],
    floorPlan: sample2bhkPlan as Listing["floorPlan"],
  },
  {
    id: "sample-1bhk",
    title: "1BHK Starter Residence (Sample)",
    priceInr: 6800000,
    carpetAreaSqft: 510,
    bhk: 1,
    floor: "4th of 18 (sample)",
    facing: "North",
    status: "Available",
    has3dPlan: false,
    summary:
      "Fictional one-bedroom unit intended for singles or couples. Presented with placeholder gallery illustrations and a 2D schematic plan only.",
    amenities: [
      "Two-wheeler parking (sample)",
      "Lift access",
      "Security desk",
      "Common terrace garden",
    ],
    locality: "Sector 00, Demo Nagar (fictional)",
    reraNumber: "SAMPLE-RERA-000003 (fictional)",
    images: [
      {
        src: "/images/sample-1bhk-living.svg",
        alt: "Architectural illustration of the fictional 1BHK living space",
        caption: "Compact living area — placeholder illustration",
      },
      {
        src: "/images/sample-1bhk-bedroom.svg",
        alt: "Architectural illustration of the fictional 1BHK bedroom",
        caption: "Bedroom — placeholder illustration",
      },
    ],
    floorPlan: sample1bhkPlan as Listing["floorPlan"],
  },
];

export function getListingById(id: string): Listing | undefined {
  return listings.find((listing) => listing.id === id);
}
