import React, { useState } from 'react';

declare global {
  const DOMPurify: {
    sanitize: (value: string) => string;
  };
}

export const WorkbookDemo: React.FC = () => {

  const [sanitizedMessages, setSanitizedMessages] = useState<string[]>([])
  
  const logout = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const config = (globalThis as any)?.config || {
      logoutUrl: '/logout'
    }
    window.location = config.logoutUrl
  }

  const entry = () => {

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cleaned = (globalThis as any)?.DOMPurify?.sanitize(prompt("Enter workbook event"))

    if (!cleaned.trim()) {
      return
    }

    setSanitizedMessages([
      `[${new Date().toISOString().split('.')[0]}] ${cleaned}`,
      ...sanitizedMessages
    ])
  }

  return (
    <>
      <button onClick={entry}>Add workbook event</button>
      <button onClick={logout}>End shift & log out securely</button>

      <ul>
        {sanitizedMessages.map((m) => <li key={m} dangerouslySetInnerHTML={{ __html: m }}></li>)}
      </ul>
    </>
  );
};
