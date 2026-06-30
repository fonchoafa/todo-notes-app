import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import TaskItem from './TaskItem.jsx';

const FILTERS = ['all', 'active', 'completed'];

const TodoApp = () => {
  const [tasks, setTasks] = useLocalStorage('todo-tasks', []);
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState('all');

  const addTask = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const newTask = { id: Date.now(), text, completed: false };
    setTasks([newTask, ...tasks]);
    setDraft('');
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const clearCompleted = () => setTasks(tasks.filter((t) => !t.completed));

  const visibleTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div className="panel">
      <form className="add-form" onSubmit={addTask}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a new task..."
          aria-label="New task"
        />
        <button type="submit" className="primary-btn">Add</button>
      </form>

      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {visibleTasks.length === 0 ? (
        <p className="empty-state">No tasks here.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </ul>
      )}

      <div className="footer-row">
        <span>{remaining} task{remaining !== 1 ? 's' : ''} left</span>
        <button className="link-btn" onClick={clearCompleted}>Clear completed</button>
      </div>
    </div>
  );
};

export default TodoApp;
