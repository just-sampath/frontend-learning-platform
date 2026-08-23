# Planted review: copy RTK cache into useState

Used in week 8 day 6.

```tsx
const { data } = useGetIssuesQuery(args);
const [issues, setIssues] = useState([]);

useEffect(() => {
  if (data) setIssues(data.items);
}, [data]);
```

The review must say:

- RTK Query already owns this cache.
- Duplicating it creates a second source of truth that goes stale on invalidation.
- Render `data` (and loading/error from the hook) instead.
