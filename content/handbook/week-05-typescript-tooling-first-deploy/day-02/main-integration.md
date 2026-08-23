# Main project: today's slice

intended weekday: Tuesday

Project: Product Explorer (phase 3 of 3)

## Add

1. Make product sorting accept an explicit safe field type (`ProductSortField` from yesterday, or a `keyof` slice of `Product` if that set is exactly the sortable keys).
2. Add a generic compare-by-field helper only if the Product Explorer version stays shorter or clearer than the union. If not, keep the union and delete the generic draft.
3. Keep the missing-value policy in the product domain (where empty rating or missing category goes in the sort). Do not hide that policy inside a "clever" generic.
4. Confirm a misspelt sort field is a compile error. You do not need a runtime test for that.

## Done when

- [ ] Sort fields are a closed set at compile time.
- [ ] Query functions still return `Product[]` (or paginated `Product` data), not `any`.
- [ ] You can point at either a union or a small generic and say why you kept it.
- [ ] Search, filter, and sort still behave as in week 4.

## Do not

- Build a generic table framework.
- Introduce `as any` to force a sort.
- Change URL parameter names.

## Next

Attempt Q084 to Q086 closed book, then open [feedback.md](feedback.md).
