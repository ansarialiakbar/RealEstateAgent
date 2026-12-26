# Design System — Sample Realty Demo

Status: Approved (deep green, cream & brass revision). Flat colors only — no gradients, no glows, no frosted glass/backdrop blur, and no emoji icons.

## 1. Visual Direction
Heritage architectural brochure palette inspired by deep forest green stonework, warm unbleached paper, and brushed brass signage. Light and dark sections alternate for depth without gradients. Flat surfaces, hairline borders, generous spacing, high readability on mid-range Android screens.

## 2. Color Tokens

| Role | CSS Variable | Hex | Usage |
|---|---|---|---|
| Background | `--color-bg` | `#FAF7F0` | Light page canvas (warm off-white) |
| Surface | `--color-surface` | `#FFFFFF` | Cards, panels, inputs, modals on light bands |
| Muted Surface | `--color-surface-muted` | `#F0EBDF` | Recessed panels, chips, subtle controls |
| Primary Ink | `--color-ink` | `#1B1A17` | Headings and primary body text on light surfaces |
| Muted Ink | `--color-ink-muted` | `#555048` | Secondary labels, captions, metadata on light surfaces |
| Deep Green | `--color-deep` | `#123B2E` | Hero band, mid-page feature band, footer, 360° viewer chips, secondary button outline |
| Cream on Deep | `--color-cream-on-deep` | `#F6F1E4` | Text and icons placed on `--color-deep` |
| Brass | `--color-brass` | `#D4AF5A` | Accent on dark surfaces **only**; primary button fill (with `#123B2E` text); 360° hotspot markers |
| Brass Hover | `--color-brass-hover` | `#C49E48` | Hover/pressed state for primary brass buttons (passes AA with `#123B2E`) |
| Brass Text | `--color-brass-text` | `#7A5A12` | Brass text and icons on light surfaces (`#FAF7F0`, `#FFFFFF`, `#F0EBDF`) |
| Border | `--color-border` | `#D8D1C5` | Decorative dividers and card outlines only (`1px solid`) |
| Border Strong | `--color-border-strong` | `#857D70` | Visible edges of inputs, selects, filter chips, checkboxes, and controls on light surfaces |
| WhatsApp Action | `--color-whatsapp` | `#1F6E4A` | Restrained WhatsApp button fill (white text; add `#F6F1E4` border when placed on `--color-deep`) |
| Danger | `--color-danger` | `#A63232` | Validation errors and critical notices |

## 3. Verified WCAG 2.1 Contrast Table

| Pair (Foreground / Background) | Hex Pair | Ratio | WCAG Status | Rule |
|---|---|---|---|---|
| Ink on Background | `#1B1A17` / `#FAF7F0` | 16.23:1 | AAA | Primary text on canvas |
| Ink on Surface | `#1B1A17` / `#FFFFFF` | 17.37:1 | AAA | Primary text on cards |
| Ink on Muted Surface | `#1B1A17` / `#F0EBDF` | 14.60:1 | AAA | Primary text on muted bands |
| Muted Ink on Background | `#555048` / `#FAF7F0` | 7.46:1 | AAA | Secondary text on canvas |
| Muted Ink on Surface | `#555048` / `#FFFFFF` | 7.99:1 | AAA | Secondary text on cards |
| Muted Ink on Muted Surface | `#555048` / `#F0EBDF` | 6.71:1 | AA | Secondary text on muted bands |
| Cream on Deep Green | `#F6F1E4` / `#123B2E` | 11.00:1 | AAA | Text on hero, feature band, footer, 360° chips |
| Brass on Deep Green | `#D4AF5A` / `#123B2E` | 5.96:1 | AA | Accent text, icons & 360° hotspot markers on deep green |
| Deep Green on Brass Button | `#123B2E` / `#D4AF5A` | 5.96:1 | AA | Primary button label |
| Deep Green on Brass Hover | `#123B2E` / `#C49E48` | 4.92:1 | AA | Hover/pressed primary button |
| Brass Text on Background | `#7A5A12` / `#FAF7F0` | 5.94:1 | AA | Brass labels/links on canvas |
| Brass Text on Surface | `#7A5A12` / `#FFFFFF` | 6.36:1 | AA | Brass labels/links on cards |
| Brass Text on Muted Surface | `#7A5A12` / `#F0EBDF` | 5.35:1 | AA | Brass labels/links on muted bands |
| Deep Green on Background | `#123B2E` / `#FAF7F0` | 11.60:1 | AAA | Secondary button text & outline on light canvas |
| Deep Green on Surface | `#123B2E` / `#FFFFFF` | 12.41:1 | AAA | Secondary button text & outline on cards |
| Deep Green on Muted Surface | `#123B2E` / `#F0EBDF` | 10.43:1 | AAA | Secondary button text & outline on muted bands |
| White on WhatsApp Green | `#FFFFFF` / `#1F6E4A` | 6.20:1 | AA | WhatsApp button label |
| WhatsApp Green on Deep Green | `#1F6E4A` / `#123B2E` | 2.00:1 | UI FAIL (fill only) | Always add `1px` `#F6F1E4` border when placed on `--color-deep` |
| Danger on Background | `#A63232` / `#FAF7F0` | 6.27:1 | AA | Form error text |
| Danger on Surface | `#A63232` / `#FFFFFF` | 6.71:1 | AA | Form error text |
| Danger on Muted Surface | `#A63232` / `#F0EBDF` | 5.64:1 | AA | Form error text |
| Strong Border on Surface | `#857D70` / `#FFFFFF` | 4.06:1 | UI 3:1 Pass | Input/select/chip edges on cards |
| Strong Border on Background | `#857D70` / `#FAF7F0` | 3.80:1 | UI 3:1 Pass | Input/select/chip edges on canvas |
| Strong Border on Muted Surface | `#857D70` / `#F0EBDF` | 3.42:1 | UI 3:1 Pass | Input/select/chip edges on muted surfaces |

> **Interactive Control & Focus Ring Rule**: All interactive controls must have at least a **3:1** contrast edge (`--color-border-strong`, `--color-deep`, or `--color-cream-on-deep` on dark bands) or solid fill against their adjacent surface. Keyboard focus rings use `2px` solid `--color-deep` on light surfaces and `--color-brass` on dark surfaces (`>= 5.9:1` contrast) with `2px` offset.

## 4. Typography
- **Headings**: `Newsreader` (Google Fonts via `next/font/google`), weights `400`, `500`, `600`. Sentence case, tight tracking (`-0.01em`), hero headline ~`56px` desktop (`lg:text-[3.5rem]`) / `36px` mobile (`text-4xl`).
- **Body & UI**: `DM Sans` (Google Fonts via `next/font/google`), weights `400`, `500`, `600`.
- **Minimum sizes**: Body text at least **`16px`** (`text-base`); smallest labels, captions, and metadata at least **`13px`** (`text-[13px]`).
- **Numerals**: Use `font-variant-numeric: tabular-nums` for `₹` prices, carpet areas, and EMI figures.
- **Measure**: Keep prose line length under `68ch`.

## 5. Layout, Radius & Elevation
- **Radius**: `6px` (`rounded-md`) for buttons, inputs, and chips; `8px` (`rounded-lg`) for cards, viewports, and dialogs.
- **Borders**: `1px solid var(--color-border)` for decorative structure; `1px solid var(--color-border-strong)` (or `--color-deep`) for interactive controls.
- **Shadows**: Minimal single-step only where sticky separation is needed (`0 1px 2px rgba(27, 26, 23, 0.08)`).
- **Spacing**: 4/8px rhythm; alternate light (`#FAF7F0` / `#FFFFFF`) and dark (`#123B2E`) bands for depth without gradients.
- **Touch Targets**: Minimum `44×44px` on all interactive controls.
- **Demo Notice**: Every page displays a quiet, persistent `"Demo / sample content"` banner and footer disclaimer.

## 6. Icons & Motion
- **Icons**: `lucide-react` only (MIT license), `1.5–1.75px` stroke, consistent sizing. Hide decorative icons with `aria-hidden="true"`. No emojis.
- **Motion**: Restrained, user-triggered transitions (`150–250ms ease-out`). Always honor `prefers-reduced-motion`.

## 7. Interactive Media & 360° Viewer Rules
- 3D and 360° viewers load lazily on user intent (**"View in 3D"** / **"Start 360° tour"**) and never hijack vertical page scrolling (`touch-action: pan-y`).
- All 360° viewer controls, room names, and hotspot labels sit on **solid `--color-deep` (`#123B2E`) chips with `--color-cream-on-deep` (`#F6F1E4`) text** (no raw text over photos).
- Hotspot markers are **brass (`#D4AF5A`) on deep green (`#123B2E`)** (`5.96:1` contrast).
- Always provide a manual **"Switch to simple view"** toggle alongside WebGL detection (never treat missing `navigator.deviceMemory` as a weak device).
