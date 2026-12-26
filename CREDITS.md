# Credits & Licenses

All content in this repository is fictional sample data for demonstration purposes.

## Software Dependencies

### Runtime Dependencies

| Package | Version | License | Purpose |
|---|---|---|---|
| `next` | `16.5.3` | MIT | App Router framework |
| `react` | `19.3.1` | MIT | UI runtime |
| `react-dom` | `19.3.1` | MIT | DOM renderer |
| `lucide-react` | `1.96.0` | ISC | SVG UI icons (no emojis) |
| `zod` | `4.6.7` | MIT | Build-time data validation (Task 2) |
| `three` | `0.188.0` | MIT | Shared WebGL engine for 3D and 360° viewer |
| `@react-three/fiber` | `9.8.2` | MIT | React renderer for Three.js (Task 4) |
| `@react-three/drei` | `10.7.9` | MIT | Lightweight Three.js helpers (Task 4) |
| `@photo-sphere-viewer/core` | `5.15.1` | MIT | 360° equirectangular panorama viewer (Task 3) |
| `@photo-sphere-viewer/virtual-tour-plugin` | `5.15.1` | MIT | Linked room navigation for 360° tour (Task 3) |
| `@photo-sphere-viewer/markers-plugin` | `5.15.1` | MIT | Room hotspots for 360° tour (Task 3) |

### Development Dependencies

| Package | Version | License | Purpose |
|---|---|---|---|
| `typescript` | `5.9.3` | Apache-2.0 | Strict static typing |
| `tailwindcss` | `4.3.5` | MIT | Utility CSS styling |
| `@tailwindcss/postcss` | `4.3.5` | MIT | PostCSS plugin for Tailwind v4 |
| `@types/node` | `26.6.12` | MIT | Node.js type definitions |
| `@types/react` | `19.3.4` | MIT | React type definitions |
| `@types/react-dom` | `19.3.0` | MIT | React DOM type definitions |
| `@types/three` | `0.188.0` | MIT | Three.js type definitions |

### Peer-Dependency Compatibility Verified (`npm view`)
- `three@0.188.0` satisfies:
  - `@react-three/fiber@9.8.2` (`three: >=0.156`)
  - `@react-three/drei@10.7.9` (`three: >=0.159`)
  - `@photo-sphere-viewer/core@5.15.1` (`three: ^0.185.1`)
- `react@19.3.1` & `react-dom@19.3.1` satisfy:
  - `@react-three/fiber@9.8.2` (`>=19 <19.4`)
  - `@react-three/drei@10.7.9` (`^19`)
- `@photo-sphere-viewer/virtual-tour-plugin@5.15.1` and `markers-plugin@5.15.1` match `@photo-sphere-viewer/core@5.15.1`.

## Media Assets
- **Fonts**: `Newsreader` and `DM Sans` via Google Fonts (`next/font/google`, SIL Open Font License 1.1).
- **Placeholder photos**: Custom flat SVG architectural illustrations generated directly for this demo (`public/images/sample-*.svg`), CC0 / project-owned placeholder art with zero external hotlinks.
- **Placeholder 360° panoramas** (CC0 1.0 Public Domain, downloaded locally into `public/tours/sample-3bhk/`, resized from `8192×4096` to `2048×1024` JPEG for mobile performance; no hotlinking):
  - `living-room.jpg` (260.4 KB) — Poly Haven [`wooden_lounge`](https://polyhaven.com/a/wooden_lounge) (CC0)
  - `kitchen.jpg` (331.6 KB) — Poly Haven [`kiara_interior`](https://polyhaven.com/a/kiara_interior) (CC0)
  - `master-bedroom.jpg` (192.7 KB) — Poly Haven [`hotel_room`](https://polyhaven.com/a/hotel_room) (CC0)
  - `balcony.jpg` (194.6 KB) — Poly Haven [`hotel_rooftop_balcony`](https://polyhaven.com/a/hotel_rooftop_balcony) (CC0)
