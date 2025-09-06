import { useEffect, useState } from "react";

export default function TaskItem({ task, onDelete, onEdit }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer); // cleanup when task unmounts
  }, []);

  return (
    <div className="task-item">
      <input
        type="text"
        value={task.text}
        onChange={(e) => onEdit(task.id, e.target.value)}
      />
      <span className="timer">{seconds}s</span>
      <button onClick={() => onDelete(task.id)}>❌</button>
    </div>
  );
}
