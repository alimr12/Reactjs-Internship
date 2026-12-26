import React from "react";
import { AuthProvider } from "./components/AuthContext";
import Navbar from "./components/Navbar";
import LoginButton from "./components/LoginButton";
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <div className="app">
        <Navbar />
        <h1>React Day 8</h1>
        <p>Context API and useContext</p>
        <LoginButton />
      </div>
    </AuthProvider>
  );
}

export default App;
