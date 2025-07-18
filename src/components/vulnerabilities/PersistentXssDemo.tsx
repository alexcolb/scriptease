import React, { useState, useEffect } from 'react';
import type { VulnerabilityDemoProps } from './VulnerabilityDemoProps';

export const PersistentXssDemo: React.FC<VulnerabilityDemoProps> = ({ showHint }) => {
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
      <p><strong>Intended use:</strong> Save a comment for persistence.</p>

      <input
        type="text"
        placeholder="Enter comment"
        value={comment}
        onChange={e => setComment(e.target.value)}
        className="w-full p-2 border mb-2"
      />

      <button onClick={handleSave} className="px-4 py-1 bg-green-500 text-white rounded">
        Save
      </button>

      <div className="mt-2 p-2 border bg-white">
        <p><strong>Stored comment:</strong></p>
        <div dangerouslySetInnerHTML={{ __html: stored }} />
      </div>

      <p><strong>Malicious sink:</strong> Uses <code>innerHTML</code> on stored data.</p>
      <p><strong>Payload source:</strong> Data from <code>localStorage</code>.</p>

      {showHint && (
        <p><strong>Hint:</strong> In dev tools, run <code>localStorage.setItem(&apos;comment&apos;, &apos;&lt;svg onload=alert(1)&gt;&apos;)</code> then reload.</p>
      )}
    </div>
  );
};