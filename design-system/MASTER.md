# Design System — Sample Realty Demo

Status: Approved (overrides `ui-ux-pro-max` glassmorphism/teal suggestions per project rules).

## 1. Visual Direction
Quiet architectural brochure aesthetic grounded in warm stone, charcoal ink, and muted bronze. Flat surfaces, hairline borders, generous spacing, high readability on mid-range Android screens in daylight. No gradients, no glows, no frosted glass/backdrop blur, and no emoji icons.

## 2. Color Tokens

| Role | CSS Variable | Hex | Usage |
|---|---|---|---|
| Background | `--color-bg` | `#F7F4EE` | Page canvas (warm off-white) |
| Surface | `--color-surface` | `#FFFFFF` | Cards, panels, modals, inputs |
| Muted Surface | `--color-surface-muted` | `#EDE8DF` | Recessed bands, chips, subtle controls |
| Primary Ink | `--color-ink` | `#1F201E` | Headings, primary body text |
| Muted Ink | `--color-ink-muted` | `#57534C` | Secondary labels, captions, metadata |
| Border | `--color-border` | `#D8D1C5` | Decorative dividers and card outlines only (`1px solid`) |
| Border Strong | `--color-border-strong` | `#857D70` | Visible edges of inputs, selects, filter chips, checkboxes, and controls relying on their outline to be recognized |
| Bronze | `--color-bronze` | `#8A6539` | Primary buttons (with white text), large text (>= 18pt / 14pt bold), and icons/accents. **Do NOT use as small text on `#EDE8DF`.** |
| Dark Bronze | `--color-bronze-dark` | `#6F502C` | Hover/pressed button state and **small bronze text on `#EDE8DF`** (or any surface needing higher contrast) |
| WhatsApp Action | `--color-whatsapp` | `#1F6E4A` | Restrained WhatsApp CTA button (disabled styling when `NEXT_PUBLIC_WHATSAPP_NUMBER` is empty) |
| Danger | `--color-danger` | `#A63232` | Validation errors and critical notices |

## 3. Verified WCAG 2.1 Contrast Table

| Pair (Foreground / Background) | Hex Pair | Ratio | WCAG Status | Rule |
|---|---|---|---|---|
| Ink on Background | `#1F201E` / `#F7F4EE` | 14.88:1 | AA / AAA | Allowed everywhere |
| Ink on Surface | `#1F201E` / `#FFFFFF` | 16.33:1 | AA / AAA | Allowed everywhere |
| Ink on Muted Surface | `#1F201E` / `#EDE8DF` | 13.38:1 | AA / AAA | Allowed everywhere |
| Muted Ink on Background | `#57534C` / `#F7F4EE` | 6.96:1 | AA | Allowed everywhere |
| Muted Ink on Surface | `#57534C` / `#FFFFFF` | 7.64:1 | AA / AAA | Allowed everywhere |
| Muted Ink on Muted Surface | `#57534C` / `#EDE8DF` | 6.26:1 | AA | Allowed everywhere |
| Bronze on Surface | `#8A6539` / `#FFFFFF` | 5.24:1 | AA | Allowed |
| Bronze on Background | `#8A6539` / `#F7F4EE` | 4.78:1 | AA | Allowed |
| **Bronze on Muted Surface** | `#8A6539` / `#EDE8DF` | **4.30:1** | **AA-Large only (FAIL < 4.5:1)** | **Do NOT use for small text on `#EDE8DF`; use `#6F502C` instead** |
| White on Bronze Button | `#FFFFFF` / `#8A6539` | 5.24:1 | AA | Primary button |
| Dark Bronze on Surface | `#6F502C` / `#FFFFFF` | 7.34:1 | AA / AAA | Allowed everywhere |
| Dark Bronze on Background | `#6F502C` / `#F7F4EE` | 6.68:1 | AA | Allowed everywhere |
| Dark Bronze on Muted Surface | `#6F502C` / `#EDE8DF` | 6.01:1 | AA | Use for bronze text on `#EDE8DF` |
| White on Dark Bronze Button | `#FFFFFF` / `#6F502C` | 7.34:1 | AA / AAA | Hover/pressed primary button |
| White on WhatsApp Button | `#FFFFFF` / `#1F6E4A` | 6.20:1 | AA | WhatsApp button |
| Danger on Background | `#A63232` / `#F7F4EE` | 6.11:1 | AA | Form error text |
| Danger on Surface | `#A63232` / `#FFFFFF` | 6.71:1 | AA | Form error text |
| Danger on Muted Surface | `#A63232` / `#EDE8DF` | 5.50:1 | AA | Form error text |
| Strong Border on Surface | `#857D70` / `#FFFFFF` | 4.06:1 | UI 3:1 Pass | Inputs, selects, filter chips, checkboxes |
| Strong Border on Background | `#857D70` / `#F7F4EE` | 3.70:1 | UI 3:1 Pass | Controls on page canvas |
| Strong Border on Muted Surface | `#857D70` / `#EDE8DF` | 3.33:1 | UI 3:1 Pass | Controls on muted surface |

> **Interactive Control & Focus Ring Rule**: All interactive controls must have at least a **3:1** contrast edge (`--color-border-strong` or stronger) or solid fill against their adjacent surface. Keyboard focus rings must use dark bronze (`#6F502C`) or charcoal ink (`#1F201E`) with at least **3:1** contrast (visible `2px` outline with offset).

## 4. Typography
- **Headings**: `Newsreader` (Google Fonts via `next/font/google`), weights `400`, `500`, `600`. Sentence case, tight tracking (`-0.01em`), never all-caps labels.
- **Body & UI**: `DM Sans` (Google Fonts via `next/font/google`), weights `400`, `500`, `600`. Use `font-variant-numeric: tabular-nums` for `₹` prices, carpet areas, and EMI figures.
- **Measure**: Keep prose line length under `68ch`.

## 5. Layout, Radius & Elevation
- **Radius**: `6px` (`rounded-md`) for buttons, inputs, and chips; `8px` (`rounded-lg`) for cards, viewports, and dialogs.
- **Borders**: `1px solid var(--color-border)` for structure instead of shadows.
- **Shadows**: Minimal single-step only where sticky separation is needed (`0 1px 2px rgba(31, 32, 30, 0.06)`).
- **Spacing**: 4/8px rhythm; generous vertical breathing room on mobile and desktop.
- **Touch Targets**: Minimum `44×44px` on all interactive controls.
- **Demo Notice**: Every page displays a quiet, persistent `"Demo / sample content"` banner and footer disclaimer.

## 6. Icons & Motion
- **Icons**: `lucide-react` only (MIT license), `1.5px` stroke, consistent sizing (`16px`, `20px`, `24px`). Hide decorative icons with `aria-hidden="true"`. No emojis.
- **Motion**: Restrained, user-triggered transitions (`150–250ms ease-out`). No autoplay hero animations or scattered scroll-fade reveals. Always honor `prefers-reduced-motion`.

## 7. Interactive Media Rules
- 3D and 360° viewers load lazily on user intent (**"View in 3D"** / **"Start 360° Tour"**) and never hijack vertical page scrolling (`touch-action: pan-y`).
- Always provide a manual **"Switch to simple view"** toggle alongside WebGL detection (never treat missing `navigator.deviceMemory` as a weak device).
