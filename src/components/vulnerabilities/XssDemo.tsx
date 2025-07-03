import React, { useState, useEffect } from 'react';

export const XssDemo: React.FC = () => {
  const [hash, setHash] = useState<string>('');
  const [safeInput, setSafeInput] = useState<string>('');

  // Source #1: URL hash
  useEffect(() => {
    const h = window.location.hash.slice(1); // drop leading “#”
    if (h) setHash(h);
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <h2 className="font-semibold mb-1">Vulnerability 1: DOM-based XSS</h2>

      <p><strong>Intended use:</strong> Display user note safely from an input.</p>
      <input
        type="text"
        placeholder="Type safe text…"
        value={safeInput}
        onChange={e => setSafeInput(e.target.value)}
        className="w-full p-2 border mb-2"
      />
      <div className="text-gray-800 mb-4">{safeInput}</div>

      <p><strong>Malicious sink:</strong> Render unsanitized content from <code>location.hash</code></p>
      <div
        className="text-red-600"
        dangerouslySetInnerHTML={{ __html: hash }}
      />
      <p className="mt-2 text-sm text-gray-600">
        Try: append <code>#&lt;script&gt;alert(&#39;XSS&#39;)&lt;/script&gt;</code> to the URL.
      </p>
    </div>
  );
};
