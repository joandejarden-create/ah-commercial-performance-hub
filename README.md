# AH Commercial Performance Hub

Standalone mockup for **AH Hospitality Advisors** — commercial performance dashboard concept (LONRP Tableau recreation).

**Not part of Dealality.** Private AO engagement deliverable for Dean Auburn & Osama.

## Live demo

Deploy to Railway (see below), then share:

`https://<your-service>.up.railway.app/`

Illustrative data only — for layout, workflow, and client feedback.

## Railway deploy

1. [railway.app](https://railway.app) → **New Project** → **GitHub Repository** → select **`joandejarden-create/ah-commercial-performance-hub`**
2. No root directory override needed (repo root is the service).
3. **Networking** → **Generate Domain**
4. Push to `main` → auto-redeploys.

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
