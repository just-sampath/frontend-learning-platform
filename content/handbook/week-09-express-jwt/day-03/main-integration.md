# Main project: today's slice

intended weekday: Wednesday

Project: IssueOps

## Add

Add IssueOps login, token service, authentication, and one admin-only operation.

| File | Responsibility |
|---|---|
| `issueops-api/src/routes/authRoutes.ts` | login validation and safe user response |
| `issueops-api/src/auth/tokenService.ts` | sign and verify claims with short expiry |
| `issueops-api/src/middleware/authenticate.ts` | Bearer extraction, verification, and req.auth |
| `issueops-api/src/middleware/authorise.ts` | allowed role check |
| `issueops-api/src/routes/adminRoutes.ts` | one protected maintenance action |

## Done when

- [ ] 401 for absent/invalid identity
- [ ] 403 for authenticated disallowed role
- [ ] UI hiding not treated as security
- [ ] JWT contents described accurately
- [ ] Secret comes from server environment

## Keep for later

- Frontend login
- Refresh token
- Production user storage

Do not pull a later requirement into today because the file is already open.
