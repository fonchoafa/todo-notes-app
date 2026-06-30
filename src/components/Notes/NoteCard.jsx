import { useState } from 'react';

const NoteCard = ({ note, onSave, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(note.title);
  const [draftBody, setDraftBody] = useState(note.body);

  const handleSave = () => {
    onSave(note.id, { title: draftTitle.trim() || 'Untitled', body: draftBody.trim() });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraftTitle(note.title);
    setDraftBody(note.body);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="note-card editing">
        <input
          className="note-title-input"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          placeholder="Title"
        />
        <textarea
          className="note-body-input"
          value={draftBody}
          onChange={(e) => setDraftBody(e.target.value)}
          placeholder="Write your note..."
          rows={4}
        />
        <div className="note-actions">
          <button className="primary-btn small" onClick={handleSave}>Save</button>
          <button className="ghost-btn small" onClick={handleCancel}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="note-card">
      <h3 className="note-title">{note.title}</h3>
      <p className="note-body">{note.body}</p>
      <div className="note-actions">
        <button className="icon-btn" onClick={() => setIsEditing(true)} aria-label="Edit note">✎</button>
        <button className="icon-btn delete-btn" onClick={() => onDelete(note.id)} aria-label="Delete note">✕</button>
      </div>
    </div>
  );
};

export default NoteCard;
