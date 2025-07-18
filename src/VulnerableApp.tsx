import React, { useState, useEffect, lazy, Suspense } from 'react';
import { fetchItems } from './mock/api';
import type { DataItem } from './mock/api';

const MockContent = lazy(() =>
  import(/* webpackChunkName: "MockContent" */ './components/MockContent')
);

import { XssDemo } from './components/vulnerabilities/XssDemo';
import { EvalDemo } from './components/vulnerabilities/EvalDemo';
import { RedirectDemo } from './components/vulnerabilities/RedirectDemo';
import { PersistentXssDemo } from './components/vulnerabilities/PersistentXssDemo';
import { ProtoPollutionDemo } from './components/vulnerabilities/ProtoPollutionDemo';

const demos = [
  { Component: XssDemo, title: 'DOM-based XSS' },
  { Component: EvalDemo, title: 'Unsafe Eval' },
  { Component: RedirectDemo, title: 'Open Redirect via Cookie' },
  { Component: PersistentXssDemo, title: 'Persistent XSS' },
  { Component: ProtoPollutionDemo, title: 'Prototype Pollution' },
];

const VulnerableApp: React.FC = () => {
  const [items, setItems] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMock, setShowMock] = useState(false);
  const [showHints, setShowHints] = useState(false);

  useEffect(() => {
    fetchItems().then(data => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4 p-8">
      <h1 className="text-3xl font-bold">scriptease SPA</h1>

      <div className="space-x-2">
        <button
          onClick={() => setShowMock(prev => !prev)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          {showMock ? 'Hide Mock Content' : 'Load Mock Content'}
        </button>
        <button
          onClick={() => setShowHints(prev => !prev)}
          className="px-4 py-2 bg-gray-600 text-white rounded"
        >
          {showHints ? 'Hide All Hints' : 'Show All Hints'}
        </button>
      </div>

      {showMock && (
        <Suspense fallback={<p>Loading mock content…</p>}>
          {loading ? <p>Loading items…</p> : <MockContent items={items} />}
        </Suspense>
      )}

      {demos.map(({ Component, title }, idx) => (
        <div key={title} className="w-full max-w-md">
          <h2 className="text-2xl font-bold mb-2">
            Vulnerability {idx + 1}: {title}
          </h2>
          <Component showHint={showHints} />
        </div>
      ))}
    </div>
  );
};

export default VulnerableApp;