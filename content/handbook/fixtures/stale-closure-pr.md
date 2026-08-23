# AI review lab: stale closure pull request

Used in week 14 day 5.

Seed this change (or ask an AI tool to "fix the timer") and then review the diff yourself.

```tsx
import { useEffect, useState } from "react";

export function Tick({ onTick }: { onTick: (n: number) => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1);
      onTick(count + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <p>{count}</p>;
}
```

Defects a reviewer must catch:

1. Stale `count` inside the interval (missing functional update).
2. `onTick` is used but not in the dependency array: or, better, not called from an effect that way.
3. No test that the interval is cleared.

Do not accept a "fix" that only adds `count` to the dependency array and restarts the interval every tick.
