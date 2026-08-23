// Week 6 day 5 planted bug.
// Filtered tasks are synced into state through an effect. That is the wrong model.

import { useEffect, useState } from "react";

type Task = { id: string; title: string; status: string };

export function TaskBoard({ tasks }: { tasks: Task[] }) {
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(tasks);

  useEffect(() => {
    setVisible(tasks.filter((task) => task.title.includes(query)));
  }, [tasks, query]);

  return (
    <div>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul>
        {visible.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}
