import React, { useRef } from "react";

function FocusInput() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div className="section">
      <h2>Input Focus</h2>
      <input ref={inputRef} type="text" placeholder="Enter your name" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

export default FocusInput;
