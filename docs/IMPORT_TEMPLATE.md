# CSV Import Template (Members)

Required columns:
- firstName
- lastName
- joinedAt (YYYY-MM-DD)
- locationName

Recommended columns:
- email, phone, address, city, state, zip
- membershipStatus (active|inactive|left|deceased)
- baptized (true|false)
- maritalStatus
- notes

Example CSV:
```
firstName,lastName,joinedAt,locationName,email,phone,membershipStatus
Jane,Doe,2024-05-12,Chicago,jane@example.com,3125551212,active
```

Validation rules:
- joinedAt must be valid date
- locationName must match a seeded location
- membershipStatus defaults to active if empty
