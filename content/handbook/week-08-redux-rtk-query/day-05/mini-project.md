# Mini-project: Optimistic Reaction Board

intended weekday: Friday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a post list where reaction mutations update immediately, reject selected requests, and roll back exactly.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

Render a short feed of post cards. Reaction buttons and counts sit at the bottom of each post. Clicking a reaction changes the count immediately and marks that action as pending. A selected failure restores the exact previous count and places a concise error near the post, without turning the whole feed into an error page.

```text
┌ Reaction board ─────────────────────────────┐
│ Priya · Release notes                      │
│ The new search is live for the support team.
│ [👍 12] [🎉 4] [❤️ 7]   Saving...          │
│                                            │
│ Failure: Could not save that reaction.     │
│ The count has returned to its old value.   │
└────────────────────────────────────────────┘
```

Use the post and reaction flow in the [official Redux Essentials application](https://redux.js.org/tutorials/essentials/part-4-using-data) as a behavioural reference. Implement the optimistic cache patch and rollback required below.

## Must work

- Provide list and detail cache tags
- Optimistically update the correct cached record
- Keep the undo patch and roll back failure
- Prevent or define concurrent clicks
- Show subtle pending and accessible failure feedback

## Boundary cases to trigger

- Two fast clicks
- Post missing from one cache
- Server returns conflict
- List and detail open in sequence

## Constraints

- No manual duplicate post slice
- Failure must restore exact count
- Test success and rollback

## Suggested files

- `reaction-board/src/features/posts/postApi.ts`
- `reaction-board/src/features/posts/ReactionButton.tsx`
- `reaction-board/src/mocks/handlers.ts`
- `reaction-board/src/features/posts/ReactionButton.test.tsx`

## Do not build

- Offline queue
- WebSocket
- Undo toast

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
