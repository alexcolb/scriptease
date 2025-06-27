import React, { useEffect, useState, lazy, Suspense } from 'react';
import { fetchItems } from './mock/api';
import type { DataItem } from './mock/api';

const MockContent = lazy(() =>
  import(
    /* webpackChunkName: "MockContent" */
    './components/MockContent'
  )
);

const App: React.FC = () => {
  const [items, setItems] = useState<DataItem[]>([]);
  const [showMock, setShowMock] = useState<boolean>(false);

  useEffect(() => {
    fetchItems().then(data => setItems(data));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">scriptease SPA</h1>
      <button
        onClick={() => setShowMock(prev => !prev)}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        {showMock ? 'Hide' : 'Load'} Mock Content
      </button>
      {showMock && (
        <Suspense fallback={<p>Loading content…</p>}>
          <MockContent items={items} />
        </Suspense>
      )}
    </div>
  );
};

export default App;
