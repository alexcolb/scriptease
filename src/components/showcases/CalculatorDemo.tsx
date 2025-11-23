import React, { useState } from 'react';

export const CalculatorDemo: React.FC = () => {
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('');

  const handleRun = () => {
    try {
      // executes the expression
      const res = eval(expr);
      setResult(String(res));
    } catch {
      setResult('Error');
    }
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <p><strong>Intended use:</strong> Perform quick calculations (e.g. <code>1+2</code>).</p>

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
    </div>
  );
};
