import React, { useState, useCallback } from "react";
import Button from "./components/Button";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div className="app">
      <div className="counter">
        <h1>React Day 6</h1>
        <h2>useCallback Example</h2>
        <p>Count: {count}</p>
        <Button onClick={increment}>
          Increment Count
        </Button>
        <p>Other Count: {otherCount}</p>
        <button onClick={() => setOtherCount(otherCount + 1)}>
          Increment Other Count
        </button>
      </div>
    </div>
  );
}

export default App;
