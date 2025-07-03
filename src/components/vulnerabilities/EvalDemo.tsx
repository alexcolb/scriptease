import React, { useState } from 'react';

export const EvalDemo: React.FC = () => {
  const [expr, setExpr] = useState<string>('');
  const [result, setResult] = useState<string>('');

  // Source #2: input.value
  const handleRun = () => {
    try {
      // Unsafe sink: direct eval (also serves as calculation)
      // eslint-disable-next-line no-eval
      const res = eval(expr);
      setResult(String(res));
    } catch {
      setResult('Error');
    }
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <h2 className="font-semibold mb-1">Vulnerability 2: Unsafe Eval</h2>

      <p><strong>Intended use:</strong> Perform math calculations (e.g. <code>1+2</code>).</p>
      <p><strong>Malicious sink:</strong> Executes any JS via <code>eval</code>.</p>

      <input
        type="text"
        placeholder="e.g. 1+2 or alert('XSS')"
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
