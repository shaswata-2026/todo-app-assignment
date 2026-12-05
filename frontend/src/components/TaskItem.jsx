
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="task-item">

      <input
        type="checkbox"
        checked={task.status === "done"}
        onChange={() => onToggle(task)}
      />

      <div className="task-details">
        <h3 className={task.status === "done" ? "completed" : ""}>
          {task.title}
        </h3>

        <div className="task-meta">
          <span className={`status ${task.status}`}>
            {task.status}
          </span>

          <span className={`priority ${task.priority}`}>
            {task.priority}
          </span>
        </div>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default TaskItem;
