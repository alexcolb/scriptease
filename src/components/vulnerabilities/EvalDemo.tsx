import React, { useState } from 'react';
import type { VulnerabilityDemoProps } from './VulnerabilityDemoProps';


export const EvalDemo: React.FC<VulnerabilityDemoProps> = ({ showHint }) => {
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('');

  const handleRun = () => {
    try {
      // eslint-disable-next-line no-eval
      const res = eval(expr);
      setResult(String(res));
    } catch {
      setResult('Error');
    }
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <p><strong>Intended use:</strong> Perform math calculations (e.g. <code>1+2</code>).</p>

      {/* Feature */}
      <input
        type="text"
        placeholder="e.g. 1+2"
        value={expr}
        onChange={e => setExpr(e.target.value)}
        className="w-full p-2 border mb-2"
      />
      <button
        onClick={handleRun}
        className="px-4 py-1 bg-red-500 text-white rounded"
      >
        Run
      </button>
      <p className="mt-2">Result: {result}</p>

      <p><strong>Malicious sink:</strong> Executes any JS via <code>eval</code>.</p>
      <p><strong>Payload source:</strong> User‐provided expression (<code>input.value</code>).</p>
      {showHint && (
        <p><strong>Hint:</strong> Try a payload like <code>alert(&apos;XSS&apos;)</code> to see how eval executes arbitrary code.</p>
      )}
    </div>
  );
};