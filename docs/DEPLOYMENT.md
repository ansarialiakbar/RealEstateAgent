# Netlify Deployment Guide

This site is a Next.js App Router project (`16.5.3`) configured to deploy on **Netlify**.

## 1. Prerequisites
- A Git repository (GitHub, GitLab, or Bitbucket) containing this project.
- A Netlify account.
- Node.js `22.x` recommended (matches local development).

## 2. Build Configuration
`netlify.toml` is included at the repository root:

- **Build command**: `npm run build` (runs `npm run validate` automatically via `prebuild` before `next build`).
- **Publish directory**: `.next`
- **Plugin**: `@netlify/plugin-nextjs` (automatically installed by Netlify).

> If a build fails during `prebuild`, check the Netlify deploy log for the exact Zod validation error (missing image/panorama file, invalid number, or broken room/hotspot link).

## 3. Environment Variables (Netlify UI)
Go to **Site configuration → Environment variables** and set:

| Variable | Demo Default | Production Value |
|---|---|---|
| `NEXT_PUBLIC_DEMO_MODE` | `true` | `false` (enables indexing, `sitemap.xml`, `robots.txt` allow, and JSON-LD) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | *(empty)* | Digits only with country code, e.g. `919876543210` |
| `NEXT_PUBLIC_PHONE_NUMBER` | *(empty)* | Optional dialable number for `tel:` links |
| `NEXT_PUBLIC_SITE_URL` | *(empty)* | Full canonical URL, e.g. `https://your-domain.example` |

Never commit `.env` or `.env.local` files to Git.

## 4. Deploy Steps
1. Push the repository to your Git provider.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository — Netlify detects `netlify.toml` automatically.
4. Set the environment variables above (keep `NEXT_PUBLIC_DEMO_MODE=true` for client preview deployments).
5. Click **Deploy site**.

## 5. Post-Deploy Verification Checklist
- Confirm `/`, `/listings`, `/listings/sample-3bhk`, `/listings/sample-2bhk`, and `/listings/sample-1bhk` load without console errors.
- Confirm `/robots.txt` returns `Disallow: /` while `NEXT_PUBLIC_DEMO_MODE=true`.
- Test on a real mid-range Android phone over mobile data:
  - Scroll smoothly past the 3D floor plan and 360° tour sections.
  - Tap **"View in 3D"**, focus a room, and click **"Open 360° view"**.
  - Test **"Switch to simple view"** on both the 3D floor plan and 360° tour.
- Verify WhatsApp buttons stay disabled if `NEXT_PUBLIC_WHATSAPP_NUMBER` is empty, or open the prefilled message without auto-sending when set.

## 6. Going Live Checklist
- Replace all fictional sample content (see [README.md](../README.md)).
- Replace placeholder SVGs in `public/images/`, CC0 panoramas in `public/tours/`, and the sample brochure PDF in `public/brochures/`.
- Set `NEXT_PUBLIC_DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` in Netlify, then redeploy.
- Remove or update the `"Demo / sample content"` banner text in `src/components/layout/DemoBanner.tsx` and `src/components/layout/Footer.tsx`.
