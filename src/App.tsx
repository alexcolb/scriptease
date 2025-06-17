import React, { useEffect, useState, lazy, Suspense } from 'react';
import { fetchItems, DataItem } from './mock/api';

const MockContent = lazy(() => import('./components/MockContent'));

const App: React.FC = () => {
  const [items, setItems] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchItems().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">scriptease SPA</h1>
      {loading ? (
        <Suspense fallback={<p>Loading content...</p>}>
          <MockContent items={items} />
        </Suspense>      ) : (
        <MockContent items={items} />
      )}
    </div>
  );
};

export default App;
