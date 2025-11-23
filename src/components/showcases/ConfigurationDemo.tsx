import React, { useState, useEffect } from 'react';

export const ConfigurationDemo: React.FC = () => {
  const [stored, setStored] = useState('');
  const [config, setConfig] = useState(stored);

  useEffect(() => {
    const saved = localStorage.getItem('config');
    if (saved) {
      setStored(saved);
      setConfig(saved)
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('config', config);
    setStored(config);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cleaned = (globalThis as any)?.DOMPurify?.sanitize(stored, {
    PARSER_MEDIA_TYPE: "application/xhtml+xml"
  }) ?? stored

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <p><strong>Intended use:</strong> Save an XML configuration locally.</p>

      <textarea
        rows={3}
        value={config}
        placeholder={`<conf>
  <key>test</key>
  <val>value</val>
</conf>`}
        onChange={e => setConfig(e.target.value)}
        className="w-full p-2 border mb-2"
      ></textarea>

      <button onClick={handleSave} className="px-4 py-1 bg-green-500 text-white rounded">
        Save
      </button>

      <div className="mt-2 p-2 border bg-white">
        <strong>Stored configuration values:</strong>
        <pre dangerouslySetInnerHTML={{ __html: cleaned }} />
      </div>
    </div>
  );
};
