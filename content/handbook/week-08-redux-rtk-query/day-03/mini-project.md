# Mini-project: Normalised Team Directory

intended weekday: Wednesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a Redux directory of people and teams with entity IDs, team membership, derived selectors, and one simulated async import.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Must work

- Store people and teams by stable ID or use createEntityAdapter
- Store membership as IDs instead of nested duplicate people
- Create selectors for team members, active counts, and search
- Explain memoisation evidence
- Implement one createAsyncThunk import only to recognise pending/fulfilled/rejected patterns

## Boundary cases to trigger

- Missing member ID
- Person changes team
- Duplicate import
- Thunk fails

## Constraints

- Do not use thunk for IssueOps API later
- No copied derived arrays
- No selector side effects

## Suggested files

- `normalised-directory/src/app/store.ts`
- `normalised-directory/src/features/people/peopleSlice.ts`
- `normalised-directory/src/features/teams/teamsSlice.ts`
- `normalised-directory/src/features/directory/selectors.ts`

## Do not build

- RTK Query
- Remote server
- Complex caching

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
