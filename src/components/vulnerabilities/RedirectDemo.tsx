import React, { useEffect } from 'react';

export const RedirectDemo: React.FC = () => {
  // Source #3: document.cookie
  const redirectUrl = document.cookie
    .split('; ')
    .find(row => row.startsWith('redirectUrl='))
    ?.split('=')[1];

  useEffect(() => {
    if (redirectUrl) {
      // Dangerous sink: open redirect
      window.location.href = redirectUrl;
    }
  }, [redirectUrl]);

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <h2 className="font-semibold mb-1">Vulnerability 3: Open Redirect via Cookie</h2>

      <p><strong>Intended use:</strong> A “Go Home” button.</p>
      <button
        onClick={() => (window.location.href = '/')}
        className="px-4 py-1 bg-blue-500 text-white rounded mb-2"
      >
        Go Home
      </button>

      <p><strong>Malicious sink:</strong> Redirect based on <code>redirectUrl</code> cookie</p>
      <p className="text-sm text-gray-600">
        In console: <code>document.cookie=&quot;redirectUrl=http://evil.com&quot;</code> then refresh.
      </p>
    </div>
  );
};
