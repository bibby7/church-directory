# Ops Guide (VPS / Render / Railway)

## Backups
- Nightly Postgres dump:
  - `pg_dump $DATABASE_URL > backup.sql`
- Store in offsite storage (S3/Backblaze)

## Restore
- `psql $DATABASE_URL < backup.sql`

## SSL
- If behind a managed platform: use built-in TLS
- If VPS: use Caddy or Nginx + Let’s Encrypt

## Scaling
- Increase DB size first
- Then scale web to 2+ instances

## Monitoring
- Uptime checks on /health
- Error tracking (Sentry optional)
