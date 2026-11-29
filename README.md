# VELA ARCHITECTS — Architecture & Interior Design Studio

An editorial, security-hardened architectural portfolio and spatial exploration platform built with React, TypeScript, Vite, Three.js, GSAP ScrollTrigger, and an Express security middleware server.

> **Conceptual Demonstration Notice**: All studio offices, leadership profiles, commissions, and vector technical drawings presented in this repository are original demonstration studies created for architectural showcase purposes.

---

## 1. Project Installation

```bash
npm install
```

## 2. Local Development

Starts the security-hardened Express server with Vite middleware on port `3000`:

```bash
npm run dev
```

Open `http://localhost:3000`.

## 3. Production Build

Compiles optimized production assets into `dist/`:

```bash
npm run build
```

## 4. Previewing the Production Build

Run the production static preview or start the full Express server in production mode:

```bash
npm run preview
# or with full API & CSP security headers:
NODE_ENV=production npm start
```

## 5. Adding Projects

All architectural commissions live in `src/data/projects.ts`. Append a new `ArchitecturalProject` entry with:
- Unique `slug` and numeric `index`
- `editorialVariant` (`'monolith' | 'spatial' | 'narrative'`) to customize page rhythm
- `modelPresetId` (`'solis-pavilion' | 'vortex-tower' | 'kuroshio-forum'`)
- Material swatches, technical specifications, gallery plates, and related slugs

Update `public/sitemap.xml` when adding permanent project routes.

## 6. Adding Images

Store optimized local assets inside `src/assets/images/` and reference them via root-relative `/src/assets/images/<filename>` paths. `vite.config.ts` automatically copies `src/assets` into `dist/src/assets` during production builds. All `<img>` tags render through `src/components/ui/ResilientImage.tsx`, which enforces URL validation and provides a styled architectural fallback if an asset fails to load.

## 7. Adding 3D Models

Procedural multi-part Three.js architectural assemblies are defined in `src/three/ArchitectureModels.ts` and rendered in `src/three/ArchitectureViewport.tsx` (lazy-loaded on `/exploration` to keep initial homepage load minimal). Each part includes `userData.archMeta` defining its floor layer (`plinth | level1 | level2 | roof`), `baseY`, `explodeDeltaY`, and raycast inspection description.

## 8. Replacing Studio Branding

Studio identity, locations, contact emails, social URLs, and color tokens are centralized in `src/config/brand.ts`. Replace `public/favicon.svg`, `src/components/ui/StudioLogo.tsx`, `metadata.json`, and `index.html` metadata to rebrand the practice cleanly.

## 9. Configuring Contact Submissions & Security Architecture

The Contact & Project Enquiries page (`/contact`) integrates with `server.ts`:
- `GET /api/enquiries/challenge` issues a single-use HMAC-SHA256 token with a 2-second minimum human dwell check and 15-minute expiration.
- `POST /api/enquiries` validates `Origin`/`Referer`, requires `X-Requested-With: XMLHttpRequest`, checks a hidden honeypot field, enforces strict schema & allowlist validation, strips control characters, and applies per-IP sliding-window rate limiting.
- If deployed on a static-only CDN without `server.ts`, the form detects the absence of `/api/enquiries` and offers a direct `mailto:` architectural brief composer without faking submission success.

Configure optional environment variables (see `.env.example`):
- `ENQUIRY_HMAC_SECRET` — 32+ character signing key (auto-generated randomly in memory if omitted).
- `APP_URL` — Canonical deployment URL.
- `CONTACT_RECIPIENT_EMAIL` — Studio contact address.

## 10. Deploying to Vercel

`vercel.json` is preconfigured with SPA rewrites and strict security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).

1. Push the repository to GitHub.
2. Import the repository in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Deploy.

## 11. Deploying to Netlify

`netlify.toml` is preconfigured with `npm run build`, `publish = "dist"`, `/* -> /index.html` SPA redirects, and production security headers.

1. Connect the GitHub repository in Netlify.
2. Confirm build command (`npm run build`) and publish directory (`dist`).
3. Deploy.

## 12. Troubleshooting Common Deployment Problems

- **404 on Refresh / Direct Project URLs**: Verify `vercel.json` rewrites or `netlify.toml` `[[redirects]]` are active so `/projects/:slug` resolves to `/index.html`.
- **Missing Images in Production**: Confirm image paths match exact case sensitivity under `src/assets/images/` and keep the `copy-unbundled-src-assets` plugin in `vite.config.ts`.
- **3D Viewport Blank on Older Devices**: `ArchitectureViewport.tsx` probes WebGL availability and software WebGL (`SwiftShader`/`llvmpipe`), throttling rendering cost or presenting a clean fallback notice when WebGL is unsupported.
