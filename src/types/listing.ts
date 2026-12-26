export type ListingStatus = "Available" | "Few Left" | "Booked";

export type FacingDirection = "East" | "West" | "North" | "South" | "North-East";

export type FurnitureType =
  | "sofa"
  | "coffee-table"
  | "dining-table"
  | "bed-double"
  | "bed-single"
  | "wardrobe"
  | "counter"
  | "planter";

export interface FurnitureSpec {
  readonly type: FurnitureType;
  readonly x: number;
  readonly z: number;
  readonly w: number;
  readonly d: number;
  readonly height?: number;
}

export interface RoomSpec {
  readonly id: string;
  readonly label: string;
  readonly x: number;
  readonly z: number;
  readonly width: number;
  readonly depth: number;
  readonly floorColor: string;
  readonly tourRoomId?: string;
  readonly furniture: readonly FurnitureSpec[];
}

export interface FloorPlanData {
  readonly listingId: string;
  readonly unitWidthM: number;
  readonly unitDepthM: number;
  readonly wallHeightM: number;
  readonly wallThicknessM: number;
  readonly notes: string;
  readonly rooms: readonly RoomSpec[];
}

export interface ListingImage {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

export interface TourHotspot {
  readonly id: string;
  readonly targetRoomId: string;
  readonly yaw: number;
  readonly pitch: number;
  readonly label: string;
}

export interface TourRoom {
  readonly id: string;
  readonly name: string;
  readonly panoramaUrl: string;
  readonly yaw: number;
  readonly pitch: number;
  readonly hotspots: readonly TourHotspot[];
}

export interface TourData {
  readonly initialRoomId: string;
  readonly rooms: readonly TourRoom[];
}

export interface Listing {
  readonly id: string;
  readonly title: string;
  readonly priceInr: number;
  readonly carpetAreaSqft: number;
  readonly bhk: 1 | 2 | 3;
  readonly floor: string;
  readonly facing: FacingDirection;
  readonly status: ListingStatus;
  readonly has3dPlan: boolean;
  readonly summary: string;
  readonly amenities: readonly string[];
  readonly locality: string;
  readonly reraNumber: string;
  readonly images: readonly ListingImage[];
  readonly floorPlan: FloorPlanData;
  readonly tour?: TourData;
}
