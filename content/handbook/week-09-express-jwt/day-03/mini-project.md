# Mini-project: Role-Protected Inventory API

intended weekday: Wednesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build login plus viewer and admin inventory routes using short-lived JWTs and separate authentication and authorisation middleware.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

Start at a compact demo login with buttons or credentials for Viewer and Admin. After login, show an inventory table and the signed-in role. A viewer can read items but cannot create or delete them. An admin sees those actions. Expired, unauthenticated, and forbidden responses must have different messages.

```text
┌ Inventory                       Role: viewer [Sign out] ┐
│ SKU      Item               Stock                     │
│ A-14     Shipping labels      240                     │
│ B-07     Packing tape          38                     │
│                                                       │
│ Viewer: create and delete are not available.          │
└───────────────────────────────────────────────────────┘

Admin version: [Add item] and row [Delete] actions
```

Use the form order in [web.dev's sign-in guidance](https://web.dev/articles/sign-in-form-best-practices) for the demo login. The security behaviour comes from the JWT and middleware requirements, not the visual reference.

## Must work

- Login two seeded demo users
- Sign and verify short-lived tokens with issuer or audience settings
- Protect all inventory routes
- Allow only admin to create or delete
- Return correct 401 and 403 errors and test token expiry

## Boundary cases to trigger

- Missing token
- Malformed Bearer header
- Expired token
- Valid viewer on admin route
- Tampered token

## Constraints

- Demo passwords only and limitation documented
- No localStorage client
- No refresh token
- Never log token

## Suggested files

- `inventory-auth/src/routes/auth.ts`
- `inventory-auth/src/middleware/authenticate.ts`
- `inventory-auth/src/middleware/authorise.ts`
- `inventory-auth/src/auth/token.ts`

## Do not build

- Password hashing production design
- OAuth
- Advanced RBAC

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
