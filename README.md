# Church Directory App

Lean, location-scoped church directory with member lifecycle tracking.

## Features
- Location-scoped admin access
- Member lifecycle (joined/left) + roles held
- Location seed data for 13 campuses
- Audit log model

## Quick Start (Local)
```bash
cp .env.example .env
npm install
npm start
```

## Docker
```bash
docker compose up -d --build
```

## API
- `GET /health`
- `GET /locations`
- `GET /members?locationId=&status=`
- `POST /members`
- `PUT /members/:id`
- `DELETE /members/:id`

## Docs
- `docs/WIREFRAMES.md`
- `docs/IMPORT_TEMPLATE.md`
- `docs/OPS_GUIDE.md`
- `docs/DEPLOYMENT.md`
