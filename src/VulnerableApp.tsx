import React, { useEffect, useState, lazy, Suspense } from 'react';
import { fetchItems, saveItem } from './mock/api';
import type { DataItem } from './mock/api';

// Lazy-load MockContent to split bundle
const MockContent = lazy(() =>
  import(
    /* webpackChunkName: "MockContent" */
    './components/MockContent'
  )
);

// 1. DOM-based XSS via dangerouslySetInnerHTML
const SearchBar: React.FC = () => {
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) {
      // Source: URL parameter 'q'
      setQuery(q);
    }
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded-lg shadow my-2 w-full max-w-md">
      <h2 className="font-semibold mb-1">Search Results for:</h2>
      <div className="text-gray-800" dangerouslySetInnerHTML={{ __html: query }} />
    </div>
  );
};

// 2. Eval Injection within item creation (vulnerable use-case)
const ItemCreator: React.FC<{ onAdd: (item: DataItem) => void }> = ({ onAdd }) => {
  const [code, setCode] = useState<string>('');

  const createItem = () => {
    try {
      // Sink: eval() of user-entered JS
      // Source: user-entered JavaScript must return an item name string
      const name = eval(code);
      if (typeof name === 'string' && name.trim()) {
        saveItem({ name: name.trim() })
          .then((newItem) => {
            onAdd(newItem);
          })
          .catch((err) => {
            console.error(err);
            alert('Error saving item: ' + err.message);
          });
      } else {
        alert('Evaluated code did not return a valid name string.');
      }
    } catch (err) {
      console.error(err);
      alert('Error evaluating code.');
    }
  };

  return (
    <div className="p-4 bg-gray-100 rounded-lg shadow my-2 w-full max-w-md">
      <h2 className="font-semibold mb-1">Create Item (JS Eval)</h2>
      <textarea
        className="w-full h-24 p-2 border"
        placeholder="e.g. 'Custom Item Name'"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button
        className="mt-2 px-4 py-1 bg-blue-500 text-white rounded"
        onClick={createItem}
      >
        Add Item
      </button>
    </div>
  );
};

// 3. Open Redirect vulnerability
const Redirector: React.FC = () => {
  useEffect(() => {
    const url = new URLSearchParams(window.location.search).get('redirect');
    if (url) {
      // Source: URL parameter 'redirect'
      // Sink: window.location.href assignment
      window.location.href = url;
    }
  }, []);

  return null;
};

// 4. Insecure Storage vulnerability
const StorageSaver: React.FC = () => {
  const [token, setToken] = useState<string>('');

  const saveToken = () => {
    // Sink: localStorage
    // Source: user-entered token
    localStorage.setItem('authToken', token);
    alert('Token saved in localStorage');
  };

  return (
    <div className="p-4 bg-gray-100 rounded-lg shadow my-2 w-full max-w-md">
      <h2 className="font-semibold mb-1">Save Token</h2>
      <input
        className="w-full p-2 border mb-2"
        placeholder="Enter auth token"
        value={token}
        onChange={(e) => setToken(e.target.value)}
      />
      <button className="px-4 py-1 bg-blue-500 text-white rounded" onClick={saveToken}>
        Save to localStorage
      </button>
    </div>
  );
};

// 5. Prototype Pollution vulnerability
type Config = {
  theme: string;
  isAdmin?: boolean;
};

const ConfigLoader: React.FC = () => {
  const [config, setConfig] = useState<Config>({ theme: 'light' });

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('config');
    if (c) {
      try {
        // Source: URL parameter 'config'
        const userConfig = JSON.parse(decodeURIComponent(c));
        // Sink: Object.assign (pollutes prototype if __proto__ provided)
        const newConfig = Object.assign(config, userConfig);
        setConfig(newConfig);
      } catch (err) {
        console.error('Invalid config JSON', err);
      }
    }
  }, [config]);

  return (
    <div className="p-4 bg-gray-100 rounded-lg shadow my-2 w-full max-w-md">
      <h2 className="font-semibold mb-1">Config</h2>
      <p>Theme: {config.theme}</p>
      <p>Admin: {config.isAdmin ? 'Yes' : 'No'}</p>
    </div>
  );
};

const App: React.FC = () => {
  const [items, setItems] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showMock, setShowMock] = useState<boolean>(false);


  useEffect(() => {
    fetchItems().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);
  const handleAdd = (item: DataItem) => {
    setItems((prev) => [...prev, item]);
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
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
      <SearchBar />
      <ItemCreator onAdd={handleAdd} />
      <Redirector />
      <StorageSaver />
      <ConfigLoader />
    </div>
  );
};

export default App;
