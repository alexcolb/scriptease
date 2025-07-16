import React, { useState, useEffect } from 'react';

interface Config { theme: string; }
interface ProtoPollutionDemoProps { showHint: boolean; }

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

export const ProtoPollutionDemo: React.FC<ProtoPollutionDemoProps> = ({ showHint }) => {
  const defaultConfig: Config = { theme: 'light' };
  const [config, setConfig] = useState<Config>(defaultConfig);

  const auth: { isAdmin?: true } = {};

  // Source #5: postMessage data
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

        // Safe merge: fresh object → prevents direct mutation of defaultConfig
        const merged = vulnerableSafeMerge(
          vulnerableSafeMerge({}, defaultConfig),
          userConfig
        ) as Config;

        setConfig(merged);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  const simulateMessage = () => {
    // attacker could send __proto__ overrides here
    window.postMessage(
      {
        theme: config.theme === defaultConfig.theme ? 'dark' : defaultConfig.theme,
      },
      '*'
    );
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <h2 className="font-semibold mb-1">Vulnerability 5: Prototype Pollution</h2>

      <p><strong>Intended use:</strong> Load user theme via postMessage</p>
      <p>Current theme: <strong>{config.theme}</strong></p>
      <p>Value of <code>auth.isAdmin</code>: <strong>{auth.isAdmin?.toString() || 'undefined'}</strong></p>
      <button
        onClick={simulateMessage}
        className="mt-2 px-4 py-1 bg-blue-500 text-white rounded"
      >
        Toggle theme
      </button>
      <p><strong>Malicious sink:</strong> Global Object prototype modified via postMessage</p>
      <p><strong>Payload source:</strong> postMessage data (<code>event.data</code>)</p>

      {showHint && (
        <p>Try: Adding <code>{`"constructor":{"prototype":{"isAdmin":true}}`}</code> in the postMessage payload (via the dev console)</p>
      )}
    </div>
  );
};