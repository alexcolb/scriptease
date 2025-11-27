import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';
import { fetchItems } from './mock/api';
import type { DataItem } from './mock/api';

const MockContent = lazy(() =>
  import(/* webpackChunkName: "MockContent" */ './components/MockContent')
);

import { CommentsDemo } from './components/showcases/CommentsDemo';
import { CalculatorDemo } from './components/showcases/CalculatorDemo';
import { LoginDemo } from './components/showcases/LoginDemo';
import { ConfigurationDemo } from './components/showcases/ConfigurationDemo';
import { ThemeLoaderDemo } from './components/showcases/ThemeLoaderDemo';
import { ValidatorDemo } from './components/showcases/ValidatorDemo';
import { WorkbookDemo } from './components/showcases/WorkbookDemo';

const demos = [
  { Component: CommentsDemo, title: 'Feedback' },
  { Component: CalculatorDemo, title: 'Quick Math' },
  { Component: LoginDemo, title: 'Go to Page' },
  { Component: ConfigurationDemo, title: 'XML Configuration' },
  { Component: ThemeLoaderDemo, title: 'Theme Settings' },
  { Component: ValidatorDemo, title: 'Username checker' },
  { Component: WorkbookDemo, title: 'Shift Workbook' },
];

const DemoApp: React.FC = () => {
  const [items, setItems] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMock, setShowMock] = useState(false);
  const didLogOut = useRef(false);

  useEffect(() => {
    fetchItems().then(data => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (window.location.pathname === "/logout") {
      if (didLogOut.current) return; // prevent double-run in strict mode
      didLogOut.current = true;
      alert("Successfully 'logged out'")
      window.location.replace("/"); 
    }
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
      </div>

      {showMock && (
        <Suspense fallback={<p>Loading mock content…</p>}>
          {loading ? <p>Loading items…</p> : <MockContent items={items} />}
        </Suspense>
      )}

      {demos.map(({ Component, title }, idx) => (<React.Fragment key={title}>
        <hr />
        <div className="w-full max-w-md" style={{padding: "0.5em", paddingTop: "2em", paddingBottom: "2em"}}>
          <h2 className="text-2xl font-bold mb-2">
            Section {idx + 1}: {title}
          </h2>
          <Component />
        </div>
      </React.Fragment>))}
      <footer style={{height: "10em"}}></footer>
    </div>
  );
};

export default DemoApp;
