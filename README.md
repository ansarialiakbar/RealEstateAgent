# Sample Realty — Demo 3D Apartment Website

A mobile-first demonstration apartment website for Indian real estate agents, built with Next.js App Router, strict TypeScript, Tailwind CSS, React Three Fiber, and Photo Sphere Viewer.

> **Demo / sample content**: Every name, project (`Sample Heights`), city (`Sample City`), price, area, RERA identifier, image, panorama, and brochure PDF in this repository is fictional placeholder data.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start local development server |
| `npm run validate` | Run Zod validation on listings, floor plans, images, panoramas, and hotspot links |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm run build` | Validate data (`prebuild`) and build for production |
| `npm run start` | Serve production build locally |

## Environment Variables

Copy `.env.example` to `.env.local` (never commit secrets):

- `NEXT_PUBLIC_DEMO_MODE`: Keep `true` for demos (`noindex`, JSON-LD off, empty `sitemap.xml`, `robots.txt` disallows crawling). Set `false` for live launches.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: Country code + digits only. When empty, WhatsApp buttons stay disabled with a setup note.
- `NEXT_PUBLIC_PHONE_NUMBER`: Optional `tel:` number. When empty, Call buttons stay disabled.
- `NEXT_PUBLIC_SITE_URL`: Full site origin used by `sitemap.xml`, `robots.txt`, and `metadataBase` in non-demo mode.

## Replacing Sample Content

### 1. Brand, Agent & Contact Info
Edit [`src/config/site.ts`](src/config/site.ts):
- `brandName`, `agentName`, `projectName`, `city`, `sampleLocality`, `reraLabel`, `emailPlaceholder`.

### 2. Listings & Pricing
Edit [`src/data/listings.ts`](src/data/listings.ts):
- Replace `title`, `priceInr`, `carpetAreaSqft`, `bhk`, `floor`, `facing`, `status`, `summary`, `amenities`, `locality`, and `reraNumber`.
- Set `has3dPlan: true` only for listings that should load the lightweight 3D floor plan.

### 3. Floor Plan Dimensions (2D & 3D)
Edit JSON files in `src/data/floorplans/<listing-id>.json`:
- Update `unitWidthM`, `unitDepthM`, `wallHeightM`, `wallThicknessM`, and `rooms[]`.
- Optional `furniture[]` entries render simple low-poly block furniture in 3D.
- Set `tourRoomId` on a room to show the **"Open 360° view"** jump button.

### 4. Photos & Brochure PDF
- Replace placeholder SVGs in `public/images/` and update each listing's `images[]` in `src/data/listings.ts`.
- Replace `public/brochures/sample-heights-brochure.pdf` with your real project brochure.

### 5. 360° Panoramas
- Place 2:1 equirectangular JPEGs (recommended `2048×1024`, max `4096×2048`) in `public/tours/<listing-id>/<room>.jpg`.
- Update `tour.rooms[]` and hotspot `yaw`/`pitch` values in `src/data/listings.ts`.
- Run `npm run validate` to confirm every panorama file and hotspot `targetRoomId` exists.

### 6. Map Placeholder
Replace [`src/components/listings/MapPlaceholder.tsx`](src/components/listings/MapPlaceholder.tsx) with a verified map embed or static map image once real coordinates are available.

## Design System & Credits
- Design tokens and verified WCAG contrast table: [`design-system/MASTER.md`](design-system/MASTER.md)
- Dependencies, licenses, and CC0 placeholder panorama sources: [`CREDITS.md`](CREDITS.md)

## Deployment (Netlify)
See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the full Netlify setup and go-live checklist.

## Optional Future Work
- **Task 8 (Optional)**: 3D tower exterior and day/evening lighting toggle — intentionally excluded until real-phone performance testing is complete.
