export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const dateText = task.dueDate
    ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No due date";

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isOverdue =
    task.dueDate &&
    !task.completed &&
    new Date(`${task.dueDate}T00:00:00`) < today;

  return (
    <article className={`task-row ${task.completed ? "is-complete" : ""}`}>
      <button
        className="check"
        type="button"
        onClick={() => onToggle(task)}
        aria-label={task.completed ? "Mark task active" : "Mark task complete"}
        aria-pressed={task.completed}
      >
        {task.completed ? "✓" : ""}
      </button>

      <div className="task-main">
        <div className="task-title">{task.title}</div>
        <div className="task-meta">
          <span className={`chip ${(task.category || "Work").toLowerCase()}`}>
            {task.category || "Work"}
          </span>
          <span className={`due ${isOverdue ? "overdue" : ""}`}>
            {isOverdue ? "Overdue · " : ""}
            {dateText}
          </span>
        </div>
      </div>

      <div className="actions">
        <button className="action" type="button" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`}>
          ✎
        </button>
        <button className="action" type="button" onClick={() => onDelete(task._id)} aria-label={`Delete ${task.title}`}>
          ×
        </button>
      </div>
    </article>
  );
}
