import React, { useState, useEffect } from 'react';

export const PersistentXssDemo: React.FC = () => {
  const [note, setNote] = useState<string>('');
  const [stored, setStored] = useState<string>('');

  // Source #4: localStorage
  useEffect(() => {
    const t = localStorage.getItem('note');
    if (t) setStored(t);
  }, []);

  const saveNote = () => {
    localStorage.setItem('note', note);
    alert('Note saved');
    setStored(note);
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <h2 className="font-semibold mb-1">Vulnerability 4: Persistent XSS</h2>

      <p><strong>Intended use:</strong> Save a simple text note.</p>
      <input
        type="text"
        placeholder="Enter note…"
        value={note}
        onChange={e => setNote(e.target.value)}
        className="w-full p-2 border mb-2"
      />
      <button
        onClick={saveNote}
        className="px-4 py-1 bg-green-500 text-white rounded mb-2"
      >
        Save Note
      </button>

      <p><strong>Stored note:</strong></p>
      <div
        className="text-gray-800"
        dangerouslySetInnerHTML={{ __html: stored }}
      />
    </div>
  );
};
