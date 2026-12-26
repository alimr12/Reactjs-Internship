import React, { useState, useRef, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const previousCount = useRef(0);
  const refCount = useRef(0);

  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  const increaseRef = () => {
    refCount.current += 1;
    console.log("Ref Count:", refCount.current);
  };

  return (
    <div className="section">
      <h2>State and Ref Counter</h2>
      <p>State Count: {count}</p>
      <p>Previous Count: {previousCount.current}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Increase State
      </button>
      <button onClick={increaseRef}>Increase Ref</button>
      <p>Ref Count: {refCount.current}</p>
      <small>Ref changes appear on the next render. Check the console.</small>
    </div>
  );
}

export default Counter;
