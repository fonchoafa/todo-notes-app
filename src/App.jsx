import { useState } from 'react';
import TodoApp from './components/Todo/TodoApp.jsx';
import NotesApp from './components/Notes/NotesApp.jsx';

const TABS = [
  { id: 'todo', label: 'To-Do' },
  { id: 'notes', label: 'Notes' },
];

const App = () => {
  const [activeTab, setActiveTab] = useState('todo');

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>My Workspace</h1>
        <nav className="tab-bar">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              className={`tab-btn ${activeTab === id ? 'active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main>{activeTab === 'todo' ? <TodoApp /> : <NotesApp />}</main>
    </div>
  );
};

export default App;
