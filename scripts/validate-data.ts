import { existsSync } from "node:fs";
import path from "node:path";
import { listings } from "../src/data/listings";
import { listingsSchema } from "../src/lib/schemas";

const rootDir = process.cwd();
const errors: string[] = [];

const parsed = listingsSchema.safeParse(listings);
if (!parsed.success) {
  for (const issue of parsed.error.issues) {
    errors.push(`Schema error at ${issue.path.join(".")}: ${issue.message}`);
  }
} else {
  const seenIds = new Set<string>();

  for (const listing of parsed.data) {
    if (seenIds.has(listing.id)) {
      errors.push(`Duplicate listing id: "${listing.id}"`);
    }
    seenIds.add(listing.id);

    if (listing.floorPlan.listingId !== listing.id) {
      errors.push(
        `Floor plan listingId mismatch for "${listing.id}": got "${listing.floorPlan.listingId}"`
      );
    }

    const roomIds = new Set<string>();
    for (const room of listing.floorPlan.rooms) {
      if (roomIds.has(room.id)) {
        errors.push(`Duplicate floor plan room id "${room.id}" in "${listing.id}"`);
      }
      roomIds.add(room.id);

      if (room.x + room.width > listing.floorPlan.unitWidthM + 0.01) {
        errors.push(
          `Room "${room.id}" exceeds unit width in "${listing.id}" (${room.x + room.width} > ${listing.floorPlan.unitWidthM})`
        );
      }
      if (room.z + room.depth > listing.floorPlan.unitDepthM + 0.01) {
        errors.push(
          `Room "${room.id}" exceeds unit depth in "${listing.id}" (${room.z + room.depth} > ${listing.floorPlan.unitDepthM})`
        );
      }
    }

    for (const image of listing.images) {
      const publicPath = path.join(rootDir, "public", image.src.replace(/^\/+/, ""));
      if (!existsSync(publicPath)) {
        errors.push(`Missing listing image for "${listing.id}": ${image.src}`);
      }
    }

    if (listing.tour) {
      const tourRoomIds = new Set(listing.tour.rooms.map((r) => r.id));

      if (!tourRoomIds.has(listing.tour.initialRoomId)) {
        errors.push(
          `Tour initialRoomId "${listing.tour.initialRoomId}" does not exist in "${listing.id}"`
        );
      }

      for (const room of listing.floorPlan.rooms) {
        if (room.tourRoomId && !tourRoomIds.has(room.tourRoomId)) {
          errors.push(
            `Floor plan room "${room.id}" in "${listing.id}" references missing tourRoomId "${room.tourRoomId}"`
          );
        }
      }

      for (const tourRoom of listing.tour.rooms) {
        const panoramaPath = path.join(
          rootDir,
          "public",
          tourRoom.panoramaUrl.replace(/^\/+/, "")
        );
        if (!existsSync(panoramaPath)) {
          errors.push(
            `Missing panorama file for "${listing.id}" / "${tourRoom.id}": ${tourRoom.panoramaUrl}`
          );
        }

        for (const hotspot of tourRoom.hotspots) {
          if (!tourRoomIds.has(hotspot.targetRoomId)) {
            errors.push(
              `Broken hotspot "${hotspot.id}" in "${listing.id}" / "${tourRoom.id}": targetRoomId "${hotspot.targetRoomId}" not found`
            );
          }
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error("Listing data validation FAILED:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`Listing data validation passed (${listings.length} listings checked).`);
