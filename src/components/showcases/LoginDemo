import React, { useEffect } from 'react';

export const RedirectDemo: React.FC = () => {
  const redirectUrlCookie = document.cookie
    .split('; ')
    .find(row => row.startsWith('redirectUrl='))
    ?.split('=')[1];

  useEffect(() => {
    if (redirectUrlCookie) {
      document.cookie = 'redirectUrl=; Max-Age=0; path=/';
      window.location.href = redirectUrlCookie;
    }
  }, [redirectUrlCookie]);

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <p><strong>Intended use:</strong> Store a redirect target in a cookie and refresh the page.</p>

      <button
        onClick={() => {
          document.cookie = 'redirectUrl=/; path=/';
          window.location.reload();
        }}
        className="px-4 py-1 bg-blue-500 text-white rounded mb-2"
      >
        Go Home
      </button>
    </div>
  );
};
