import { z } from "zod";

export const furnitureSpecSchema = z.object({
  type: z.enum([
    "sofa",
    "coffee-table",
    "dining-table",
    "bed-double",
    "bed-single",
    "wardrobe",
    "counter",
    "planter",
  ]),
  x: z.number().finite().nonnegative(),
  z: z.number().finite().nonnegative(),
  w: z.number().finite().positive(),
  d: z.number().finite().positive(),
  height: z.number().finite().positive().optional(),
});

export const roomSpecSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  x: z.number().finite().nonnegative(),
  z: z.number().finite().nonnegative(),
  width: z.number().finite().positive(),
  depth: z.number().finite().positive(),
  floorColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  tourRoomId: z.string().min(1).optional(),
  furniture: z.array(furnitureSpecSchema),
});

export const floorPlanSchema = z.object({
  listingId: z.string().min(1),
  unitWidthM: z.number().finite().positive(),
  unitDepthM: z.number().finite().positive(),
  wallHeightM: z.number().finite().positive(),
  wallThicknessM: z.number().finite().positive(),
  notes: z.string().min(1),
  rooms: z.array(roomSpecSchema).min(1),
});

export const tourHotspotSchema = z.object({
  id: z.string().min(1),
  targetRoomId: z.string().min(1),
  yaw: z.number().finite(),
  pitch: z.number().finite(),
  label: z.string().min(1),
});

export const tourRoomSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  panoramaUrl: z.string().min(1),
  yaw: z.number().finite(),
  pitch: z.number().finite(),
  hotspots: z.array(tourHotspotSchema),
});

export const tourDataSchema = z.object({
  initialRoomId: z.string().min(1),
  rooms: z.array(tourRoomSchema).min(1),
});

export const listingImageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  caption: z.string().min(1),
});

export const listingSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  priceInr: z.number().finite().positive(),
  carpetAreaSqft: z.number().finite().positive(),
  bhk: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  floor: z.string().min(1),
  facing: z.enum(["East", "West", "North", "South", "North-East"]),
  status: z.enum(["Available", "Few Left", "Booked"]),
  has3dPlan: z.boolean(),
  summary: z.string().min(1),
  amenities: z.array(z.string().min(1)).min(1),
  locality: z.string().min(1),
  reraNumber: z.string().min(1),
  images: z.array(listingImageSchema).min(1),
  floorPlan: floorPlanSchema,
  tour: tourDataSchema.optional(),
});

export const listingsSchema = z.array(listingSchema).min(1);
