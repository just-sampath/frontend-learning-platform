# Planted review: persist React Flow internals

Used in week 12 day 5.

```ts
localStorage.setItem("workflow", JSON.stringify(reactFlowInstance.toObject()));
```

The review must say:

- `toObject()` is a view snapshot (positions, internals), not a stable domain document.
- Persist typed nodes, edges, and configuration you own.
- On load, validate with Zod. Reject malformed data.
- Version field belongs on the domain document.
