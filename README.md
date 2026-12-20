# Rivkala

The Next.js App Router site for [rivkala.com](https://rivkala.com) includes the public website, the shop and a private content dashboard. Production runs on Cloudflare Workers through OpenNext.

## Local setup

Use Node.js 22.19 or newer and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The development command prepares the public assets automatically. Use the npm scripts when starting from a clean checkout.

For admin access, copy the settings in `.dev.vars.example` into your local environment. Set `ADMIN_PASSWORD_HASH` using the example and supply a random `SESSION_SECRET` of at least 32 characters. Keep secrets in ignored local files. Use test credentials for Stripe. Run `npm run d1:migrate:local` to initialise local D1. The shop needs a configured database and products to show a populated catalogue.

## Verification

| Command | Purpose |
| --- | --- |
| `npm run check` | Check filenames, assets, lint, types and unit tests |
| `npm run assets` | Refresh generated browser assets after editing images |
| `npm run build` | Compile the production application using webpack |
| `npm start` | Serve the production build locally |
| `node scripts/smoke.mjs` | Check routes, legacy URLs, downloads and invalid requests against the local server |
| `npm run preview` | Build and preview the Cloudflare Worker locally |

Run the smoke test in a second terminal after starting the production server. See [Architecture](ARCHITECTURE.md) before adding a page or changing media. Check mobile and desktop layouts, navigation, press downloads and the affected admin screens before release.

## Production operations

`npm run deploy` publishes the Worker. `npm run d1:migrate` modifies the remote database. `npm run r2:upload-epk` replaces the official PDF in R2. Check the target account, bindings and release plan before running any of these commands.
