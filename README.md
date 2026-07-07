# AH Commercial Performance Hub

Standalone mockup for **AH Hospitality Advisors** — commercial performance dashboard concept (LONRP Tableau recreation).

**Not part of Dealality.** Private AO engagement deliverable for Dean Auburn & Osama.

## Live demo (GitHub Pages)

**https://joandejarden-create.github.io/ah-commercial-performance-hub/**

Hosted from the `docs/` folder on `main`. Illustrative data only — for layout, workflow, and client feedback.

After editing `static/`, run `node sync-docs.mjs`, commit, and push — Pages updates in ~1 minute.

## Optional: Railway deploy

Use only if you want a custom domain or separate hosting from GitHub.

1. [railway.app](https://railway.app) → **New Project** → **GitHub Repository** → **`joandejarden-create/ah-commercial-performance-hub`**
2. **Networking** → **Generate Domain**

No env vars. No database.

## Local

```bash
npm install
npm start
# http://localhost:8080
```

## Contents

| Path | Purpose |
|------|---------|
| `static/index.html` | Mockup UI |
| `static/*.js` | Data engine, LONRP views, charts |
| `server.js` | Static host + `/health` |

## Updating the mockup

Edit files in `static/` (or sync from the AO engagement workspace in `deal-capture-proxy`), commit, push.

## Client

[AH Hospitality Advisors](https://www.ahhospitalityadvisors.com/) — tech-enabled commercial consultancy.
