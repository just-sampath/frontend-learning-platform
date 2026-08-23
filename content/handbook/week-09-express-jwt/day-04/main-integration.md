# Main project: today's slice

intended weekday: Thursday

Project: IssueOps

## Add

Add narrow CORS and IssueOps frontend login/session handling, then point RTK Query to Express.

| File | Responsibility |
|---|---|
| `issueops-api/src/config.ts` | validated API origin, JWT secret, issuer, audience, port |
| `issueops-api/src/app.ts` | CORS before protected routes |
| `issueops/src/features/auth/sessionSlice.ts` | in-memory user and access token only |
| `issueops/src/features/auth/LoginRoute.tsx` | RHF/Zod login and errors |
| `issueops/src/features/issues/api/baseQuery.ts` | base URL, auth header, safe error parsing, 401 session clear |

## Done when

- [ ] Token never persists to localStorage
- [ ] Refresh requires login and limitation is documented
- [ ] 401 clears session and navigates appropriately
- [ ] 403 stays operation-specific
- [ ] Only configured origin succeeds

## Keep for later

- Refresh token
- Cookie auth
- Backend deployment

Do not pull a later requirement into today because the file is already open.
