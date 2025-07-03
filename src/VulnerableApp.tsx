import React, { useState, useEffect, lazy, Suspense } from 'react';
import {fetchItems } from './mock/api';
import type { DataItem } from './mock/api';

// Lazy-load MockContent to split bundle
const MockContent = lazy(() =>
  import(
    /* webpackChunkName: "MockContent" */
    './components/MockContent'
  )
);

import { XssDemo } from './components/vulnerabilities/XssDemo';
import { EvalDemo } from './components/vulnerabilities/EvalDemo';
import { RedirectDemo } from './components/vulnerabilities/RedirectDemo';
import { PersistentXssDemo } from './components/vulnerabilities/PersistentXssDemo';
import { ProtoPollutionDemo } from './components/vulnerabilities/ProtoPollutionDemo';

const VulnerableApp: React.FC = () => {
  const [items, setItems] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showMock, setShowMock] = useState<boolean>(false);

  useEffect(() => {
    fetchItems().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4 p-8">
      <h1 className="text-3xl font-bold">scriptease SPA</h1>

      <button
        onClick={() => setShowMock((prev) => !prev)}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        {showMock ? 'Hide Mock Content' : 'Load Mock Content'}
      </button>

      {/* Lazy-loaded MockContent chunk */}
      {showMock && (
        <Suspense fallback={<p>Loading mock content…</p>}>
          {loading ? <p>Loading items…</p> : <MockContent items={items} />}
        </Suspense>
      )}

      {/* Vulnerability demos */}
      <XssDemo />
      <EvalDemo />
      <RedirectDemo />
      <PersistentXssDemo />
      <ProtoPollutionDemo />
    </div>
  );
};

export default VulnerableApp;
