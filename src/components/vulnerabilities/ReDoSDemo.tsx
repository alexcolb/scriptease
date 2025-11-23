import React, { useEffect, useState } from 'react';


export const ReDoSDemo: React.FC = () => {

  const regex = new RegExp('^([A-Za-z0-9]+[ _-]?)+$', '')

  const [checkResult, setCheckResult] = useState<string>("Checking...");

  const generate = () => {
    const params = new URLSearchParams(window.location.search);
    params.set("username", `user${Math.random().toString().split('.')[1]}${Math.random().toString().split('.')[1]}`);
    window.history.pushState({}, "", `${window.location.pathname}?${params.toString()}`);
    window.location = window.location
  }

  const checkedUsername = (new URLSearchParams(window.location.search)).get("username")

  useEffect(() => {

    if (!checkedUsername) {
      setCheckResult("")
      return
    }

    setCheckResult(regex.test(checkedUsername) ? `${checkedUsername} is ok!` : `${checkedUsername} is invalid`)
  }, [checkedUsername])

  const result = checkResult && <p>{checkResult}</p>

  return (
    <div className="p-4 bg-gray-100 rounded shadow my-2">
      <p><strong>Intended use:</strong> Username validator</p>
      {result}
      <button onClick={generate}>Generate random username</button>
    </div>
  );
};
