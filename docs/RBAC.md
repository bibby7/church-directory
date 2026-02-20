# RBAC Rules (Location Scoped)

## Roles
- SUPER_ADMIN: full access
- AUDITOR: read-only all locations
- LOCATION_ADMIN: full CRUD within assigned location
- LOCATION_STAFF: read/write within assigned location (no deletes)
- VOLUNTEER: read-only within assigned location

## Enforcement
- Every request must resolve user + location
- For non-global roles, auto-scope all DB queries by `locationId`
- Do not trust client-provided locationId for non-global roles

## Suggested Header (for MVP)
- `x-user-id` or JWT with claims: role, locationId
