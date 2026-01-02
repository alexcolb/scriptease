import React, {useEffect, useRef, useState} from 'react';

interface TimerDemoProps {
  n: number;
}

const TimerDemo: React.FC<TimerDemoProps> = ({n}) => {

  const seconds = 3;

  const divRef = useRef<HTMLDivElement | null>(null);

  const [log, setLog] = useState<string[]>([])

  useEffect(() => {
    const sw = async () => {

      if (!divRef.current) {
        return
      }

      await navigator.serviceWorker.register("/sw.js");
      const reg = await navigator.serviceWorker.ready;

      const delayMs = seconds * 1000

      const payload = {
        type: divRef.current?.getAttribute("data-id"),
        delay: delayMs,
      }
      reg.active?.postMessage(payload);
      setLog((l) => [...l, `Triggered a '${payload.type}' job.`])
    }
    sw()
  }, [n]);

  return (<div ref={divRef} data-id="START_TIMER">
    {log.map((msg, i) => <div key={i}>{msg}</div>)}
  </div>);
};

export default TimerDemo;
