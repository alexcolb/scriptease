// src/components/vulnerabilities/ProtoPollutionDemo.tsx
import React, { useState, useEffect } from 'react';

interface Config { theme: string; }

export const ProtoPollutionDemo: React.FC = () => {
  const defaultConfig: Config = { theme: 'light' };
  const [config, setConfig] = useState<Config>(defaultConfig);

  // Source #5: postMessage data
  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data && typeof event.data === 'object') {
        const userConfig = event.data;
        // Safe merge: fresh object → prevents direct mutation of defaultConfig
        const merged = Object.assign({}, defaultConfig, userConfig);
        setConfig(merged);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  const simulateMessage = () => {
    // attacker could send __proto__ overrides here
    window.postMessage({ theme: 'dark', __proto__: { isAdmin: true } }, '*');
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <h2 className="font-semibold mb-1">Vulnerability 5: Prototype Pollution</h2>

      <p><strong>Intended use:</strong> Load user theme via postMessage</p>
      <p>Current theme: <strong>{config.theme}</strong></p>
      <button
        onClick={simulateMessage}
        className="mt-2 px-4 py-1 bg-blue-500 text-white rounded"
      >
        Simulate postMessage
      </button>
      <p className="mt-2 text-sm text-gray-600">
        After clicking, check <code>config.isAdmin</code> or <code>config.__proto__.isAdmin</code>.
      </p>
    </div>
  );
};
