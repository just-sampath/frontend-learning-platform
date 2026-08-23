# Main project: today's slice

intended weekday: Wednesday

Project: Product Explorer (phase 1 of 3)

## Add

1. Keep `src/domain/productQueries.js` as exported functions. Do not introduce a `Product` class, a `Catalogue` class, or methods that depend on `this`.
2. In `README.md`, add a five-line note headed "Why the domain stays functional" that a teammate could read. It must say, in your words:
   - products are records
   - queries are data in, new list out
   - `this` is a call-site trap you do not need here
   - modules already give you a boundary
   - a class can wait until something has identity and behaviour over time
3. If `src/main.js` still only imports modules and logs, leave it that way. No class wrappers.

## Done when

- [ ] Domain files have no `class` and no constructor used with `new`.
- [ ] The five-line README note exists and you can read it aloud without adding a sixth idea.
- [ ] Yesterday's search and filter still run.

## Do not

- Rewrite queries as instance methods (`catalogue.search()`).
- Add fetch, URL state, or a visible list (list is day 5).

## Next

Questions Q045, Q046, Q055, then [feedback.md](feedback.md).
