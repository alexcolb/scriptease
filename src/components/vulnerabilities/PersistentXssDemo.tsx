import React, { useState, useEffect } from 'react';

export const PersistentXssDemo: React.FC = () => {
  const [comment, setComment] = useState('');
  const [stored, setStored] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('comment');
    if (saved) setStored(saved);
  }, []);

  const handleSave = () => {
    localStorage.setItem('comment', comment);
    setStored(comment);
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <p><strong>Intended use:</strong> Save a note for later.</p>

      <input
        type="text"
        placeholder="Enter note"
        value={comment}
        onChange={e => setComment(e.target.value)}
        className="w-full p-2 border mb-2"
      />

      <button onClick={handleSave} className="px-4 py-1 bg-green-500 text-white rounded">
        Save
      </button>

      <div className="mt-2 p-2 border bg-white">
        <p><strong>Stored note:</strong></p>
        <div dangerouslySetInnerHTML={{ __html: stored }} />
      </div>
    </div>
  );
};
