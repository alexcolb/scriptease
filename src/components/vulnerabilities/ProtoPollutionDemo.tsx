import React, { useState, useEffect } from 'react';

interface Config { theme: string; }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const vulnerableSafeMerge = (a: Record<string, any>, b: Record<string, any>) => {
  Object.entries(b).forEach(([key, val]) => {
    if (typeof val !== 'object') {
      a[key] = val;
    } else {
      if (!a[key]) {
        a[key] = {};
      }
      vulnerableSafeMerge(a[key], val);
    }
  });
  return a;
};

export const ProtoPollutionDemo: React.FC = () => {
  const defaultConfig: Config = { theme: 'light' };
  const [config, setConfig] = useState<Config>(defaultConfig);

  const auth: { isAdmin?: true } = {};

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event?.data?.theme) {
        console.log(
          'Received UI-config message.',
          `To re-post from the console, enter:\nwindow.postMessage(${JSON.stringify(
            event.data,
            null,
            2
          )}, '*');`
        );
        const userConfig = event.data as Config;

        const merged = vulnerableSafeMerge(
          vulnerableSafeMerge({}, defaultConfig),
          userConfig
        ) as Config;

        setConfig(merged);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [defaultConfig]);

  const simulateMessage = () => {
    window.postMessage(
      {
        theme: config.theme === defaultConfig.theme ? 'dark' : defaultConfig.theme,
      },
      '*'
    );
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <p><strong>Intended use:</strong> Load UI theme via messages.</p>
      <p>Current theme: <strong>{config.theme}</strong></p>
      <p>Status flag: <strong>{auth.isAdmin?.toString() || 'undefined'}</strong></p>
      <button
        onClick={simulateMessage}
        className="mt-2 px-4 py-1 bg-blue-500 text-white rounded"
      >
        Toggle theme
      </button>
    </div>
  );
};
