import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';

const TimerComponent = lazy(() =>
  import(/* webpackChunkName: "TimerDemo" */ './showcases/TimerDemo')
);

export const TimerStarter: React.FC = () => {

  const [n, setN] = useState<number>(0);

  const getTimerValue = () => {
    setN(n + 1)
  }

  return (<>
    <button
      onClick={() => {
        getTimerValue()
      }}
      className="px-4 py-2 bg-blue-600 text-white rounded"
    >
      Start 3 second timer
    </button>

    {n ? <TimerComponent n={n}/> : null}
</>)}