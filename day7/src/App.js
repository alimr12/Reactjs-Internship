import React from "react";
import FocusInput from "./components/FocusInput";
import Counter from "./components/Counter";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>React Day 7</h1>
      <p>useRef Hook Practice</p>
      <FocusInput />
      <Counter />
    </div>
  );
}

export default App;
