const TaskItem = ({ task, onToggle, onDelete }) => {
  const { id, text, completed } = task;

  return (
    <li className={`task-item ${completed ? 'completed' : ''}`}>
      <label className="task-label">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
        />
        <span className="task-text">{text}</span>
      </label>
      <button
        className="icon-btn delete-btn"
        onClick={() => onDelete(id)}
        aria-label="Delete task"
      >
        ✕
      </button>
    </li>
  );
};

export default TaskItem;
