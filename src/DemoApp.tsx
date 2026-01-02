import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';


import { CommentsDemo } from './components/showcases/CommentsDemo';
import { CalculatorDemo } from './components/showcases/CalculatorDemo';
import { LoginDemo } from './components/showcases/LoginDemo';
import { ConfigurationDemo } from './components/showcases/ConfigurationDemo';
import { ThemeLoaderDemo } from './components/showcases/ThemeLoaderDemo';
import { ValidatorDemo } from './components/showcases/ValidatorDemo';
import { WorkbookDemo } from './components/showcases/WorkbookDemo';
import { TimerStarter } from './components/TimerStarter';

const DemoApp: React.FC = () => {
  const didLogOut = useRef(false);

  const demos = [
    { Component: CommentsDemo, title: 'Feedback' },
    { Component: CalculatorDemo, title: 'Quick math' },
    { Component: LoginDemo, title: 'Go to page' },
    { Component: ConfigurationDemo, title: 'XML configuration' },
    { Component: ThemeLoaderDemo, title: 'Theme settings' },
    { Component: ValidatorDemo, title: 'Username checker' },
    { Component: WorkbookDemo, title: 'Shift workbook' },
    { Component: TimerStarter, title: 'Timer' },
  ];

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
