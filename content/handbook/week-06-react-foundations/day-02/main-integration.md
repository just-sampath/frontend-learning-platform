# Main project: today's slice

intended weekday: Tuesday

Project: React Task Board (phase 1 of 1)

## Add

1. Move the sample tasks into `useState` in `App`. The sample array is the initial state.
2. Create: a small title field and a submit control on `App` is enough for today. Trim the title. Reject an empty title with a visible message. Give each new task a stable id (`crypto.randomUUID()` is fine) and `createdAt` as an ISO string. Status starts as `todo`. Default priority may be `medium`.
3. Status change: `TaskItem` receives a callback prop. It does not set tasks itself. Use an immutable `map`.
4. Derived counts during render: total, `todo`, `in-progress`, `done`. Display them. Do not store them.
5. Keep ids stable. Do not use the array index as `id`.

## Done when

- [ ] You can add a task and see it in the list without a refresh.
- [ ] You can move a task between statuses.
- [ ] Counts match the list.
- [ ] Empty title does not create a task.
- [ ] You did not mutate the previous tasks array.

## Do not

- Add filters yet (tomorrow).
- Add `useEffect`.
- Put counts into `useState`.

## Next

Attempt Q104 to Q106 closed book, then open [feedback.md](feedback.md).
