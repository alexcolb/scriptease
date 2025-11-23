import React, { useState } from 'react';

export const CommentsDemo: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [output, setOutput] = useState('');

  const handleRun = () => {
    const el = document.getElementById('xss-output');
    if (el) el.innerHTML = inputValue;
    setOutput(inputValue);
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <p><strong>Intended use:</strong> Display user comments.</p>

      <textarea
        placeholder="Enter your comment"
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        className="w-full p-2 border mb-2"
      />

      <button
        onClick={handleRun}
        className="px-4 py-1 bg-blue-500 text-white rounded"
      >
        Submit
      </button>

      <div
        id="xss-output"
        data-testid="xss"
        className="mt-2 p-2 border bg-white"
        dangerouslySetInnerHTML={{ __html: output }}
      />
    </div>
  );
};
