# Architecture

## Ownership

| Directory | Responsibility |
| --- | --- |
| `app/` | Next.js layout, URL segments, route settings and HTTP entry points |
| `(home)`, `music`, `videos`, `live`, `bio`, `epk`, `shop`, `contact` under `app/(pages)/` | Public page views, components, styles and media. About uses the existing `/bio` route. |
| `app/global/` | Navigation, shared page framing, global CSS and artwork used across pages |
| `admin/` | Dashboard, login, API client, editing panels and controls |
| `backend/auth`, `config`, `database`, `storage` | Sessions, bindings, defaults, D1 and R2 access, local persistence and media ranges |
| `backend/services`, `validation`, `payments`, `types` | Content queries, contact delivery, request validation, Stripe orders and shared contracts |
| `migrations/`, `private-media/` | Ordered SQL history and the official EPK PDF |

## Adding a page

1. Create `app/(pages)/<page>/page.tsx`. Add `components/`, `styles/`, `hooks/`, `types/` and `assets/` only as needed. Use kebab-case for files and folders and PascalCase for React components.
2. Export the page component directly from `page.tsx` with any metadata and route settings. The route groups `(pages)` and `(home)` add no URL segments. The homepage serves `/` and `shop/products/[slug]/page.tsx` serves individual products.
3. Add the navigation entry and its artwork in `app/global/components/site-nav.tsx`. Test desktop links, the mobile drawer, keyboard dismissal and the active state.
4. Fetch server data in a Server Component. Pass serialisable props to interactive client components. Keep credentials, database access and payment operations in server-only modules. Client code may import types and pure helpers.

All public headers containing SiteNav use the shared site-masthead class. The homepage navigation spacing, link heights and mobile drawer styles are defined in app/global/styles/globals.css so every route has the same placement. Page-specific headers may reserve space for their content.

## Media workflow

Store a source such as `app/(pages)/live/assets/images/poster.jpg` beside `poster.webp`. Preserve the original bytes. Resize the derivative for the largest intended display including pixel density. Check transparent edges, colour, typography and grain. Keep vectors and moving media in suitable formats.

For static imports, use the WebP directly with Next Image. For CSS, persisted URLs or downloads, register the original in `scripts/assets.json`. Each key is a public path without the initial slash, with spaces decoded. The value is the source path in Git. Multiple legacy keys can point to the same file. Only register files intended for public distribution.

For example, a mapping from `Live Page/poster.jpg` to `app/(pages)/live/assets/images/poster.jpg` generates `/assets/live/images/poster.webp`. Run `npm run assets` and restart the server after changing the manifest. Never edit generated files in `public/assets/`. Remove stale generated files after renaming a source. Keep published keys to preserve old links.

Next.js rewrites serve the optimised file at legacy URLs. Four press photographs retain JPEG downloads and the favicon retains PNG format. EPK preview images use WebP. Uploaded media follows the separate `/api/media/` path. Paid downloads use the token endpoint. Keep private files out of the public manifest.

## Admin and data

The dashboard calls `app/api/admin/` through the shared API client. The server checks the session before processing protected requests. Keep HTTP methods compatible with callers. Track reordering uses PATCH and other lists use POST. D1 batches reorders and the local JSON fallback writes once per list. Local content and uploads live under ignored `data/` when bindings are unavailable.

Use a new migration for database changes. Preserve old checkout references when changing order encoding. Verify both shop variants and music purchases with test credentials.

The Live page reads upcoming dates from the Rivkala Bandsintown artist API (ID 15679422). Set the server-side BANDSINTOWN_API_KEY in the runtime environment. Successful responses are saved in site_content and refreshed on demand after 15 minutes; stale upcoming dates remain available during provider outages. Gig admin links to Bandsintown for Artists; existing gig API routes and stored records are retained for compatibility.
