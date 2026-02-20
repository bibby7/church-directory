# Deployment Options

## Option A — Render (simple, reliable)
1) Create repo on GitHub
2) Add Render Postgres
3) Set env: DATABASE_URL
4) Create Web Service from repo
5) Build: `npm install` | Start: `npm start`

## Option B — VPS (full control)
- Use docker-compose.yml in repo
- `docker compose up -d --build`

## Option C — Railway (if token works)
- `railway init` → `railway up`
