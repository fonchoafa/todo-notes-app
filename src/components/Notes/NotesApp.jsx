import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import NoteCard from './NoteCard.jsx';

const NotesApp = () => {
  const [notes, setNotes] = useLocalStorage('notes-app', []);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const addNote = (e) => {
    e.preventDefault();
    if (!title.trim() && !body.trim()) return;

    const newNote = {
      id: Date.now(),
      title: title.trim() || 'Untitled',
      body: body.trim(),
    };
    setNotes([newNote, ...notes]);
    setTitle('');
    setBody('');
  };

  const saveNote = (id, updates) =>
    setNotes(notes.map((n) => (n.id === id ? { ...n, ...updates } : n)));

  const deleteNote = (id) => setNotes(notes.filter((n) => n.id !== id));

  return (
    <div className="panel">
      <form className="note-form" onSubmit={addNote}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your note..."
          rows={3}
        />
        <button type="submit" className="primary-btn">Add Note</button>
      </form>

      {notes.length === 0 ? (
        <p className="empty-state">No notes yet.</p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onSave={saveNote} onDelete={deleteNote} />
          ))}
        </div>
      )}
    </div>
  );
};

export default NotesApp;
