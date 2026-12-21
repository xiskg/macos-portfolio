# Integration notes

The portfolio is a single positioning — **Design Engineer** — served by the macOS desktop simulation at `/`. Product, engineering, AI and brand cases are native artifacts inside the desktop, all reading `src/content/portfolio.js` (plus `src/content/cases/*.js`). There is no second site.

## Routes

- `/` is the desktop. `/branding` and `/branding/` are aliases of `/` (worker rewrite; query strings preserved).
- Retired persona sites redirect into the desktop (301, GET/HEAD) in `worker/media.js`:
  - `/product-design`, `/product-design/*` → `/?open=safari&case=fastgovbid`
  - `/dev`, `/dev/` → `/?open=safari`
  - `/dev/cloud-optimizer.html` → `/?open=safari&case=cloud-optimizer`
  - `/dev/casaos-mcp.html` → `/?open=safari&case=casaos-mcp`
  - `/dev/bunker-outreach.html`, `/dev/assets/*` → `/?open=safari&case=bunker-outreach`
  - `/dev/resume`, `/dev/resume/*`, `/dev/cv.html`, `/dev/cv.pdf` → `/?open=textedit`
- `/cases/fastgovbid/fastgovbid-walkthrough.mp4` passes through the worker so browsers can request byte ranges; the size is recorded in `worker/video-meta.json` and the handler refuses assets over 8 MiB.
- `wrangler.jsonc` lists the worker-first paths: `/branding`, `/branding/`, `/dev`, `/dev/*`, `/product-design`, `/product-design/*` and the video path. Unknown paths fall through to static assets (`not_found_handling: "404-page"`).

## Build

`npm ci && npm run build` (Node.js only — the Python `product-design` build was removed). Output: `dist/`. `npm run test:media` runs `worker/media.test.js` (video ranges, HEAD, validators) and `worker/routes.test.js` (aliases, redirects, pass-through). `src/ios/` is not mounted and not bundled; mobile renders `<MobileNotice />`.

## Content & disclosure

- Public sanitized cases live in `src/content/cases/*.js` with assets under `public/cases/<id>/`: Angatu Guia, Pimcora, Client Portal (anonymized; recreation labelled), Cloud Optimizer, CasaOS MCP, Bunker Outreach, Grimório (working prototype; recreation labelled) and FastGovBid. Brand cases stay as the Brand dimension.
- Bunker Outreach uses only the reviewed public export (`xiskg/bunker-outreach-public`, snapshot `8b5a8ecf6eef`): no private source link, operational data, credentials, customer records or sole-authorship claim; the queue image is a labelled fictional reconstruction.
- No private research records, service credentials, internal data or previous persona CVs belong in this repository or in `dist/`.

## Publication

Publication requires approval. Before any push, verify the Cloudflare Workers Builds production/preview branch triggers in the connected project; those settings are not in this repository. No GitHub Actions workflows are present. Do not assume a draft PR prevents automatic deployment. After approval, push the prepared branch and open a draft PR, review checks and preview, then separately obtain approval for merge/deploy.

Rollback after an authorized deployment: restore the previous Cloudflare deployment or revert the migration commits through a reviewed PR and authorized deploy. The content is versioned code; the retired static sites and their CVs remain in git history and return with a revert. Smoke-test `/`, `/branding`, `/?open=safari&case=fastgovbid`, the other case deep links, each retired URL (301 to the expected destination) and the video range request after either operation.
