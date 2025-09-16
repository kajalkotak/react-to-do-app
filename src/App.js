import logo from "./logo.svg";
import "./App.css";
import React, { useState } from "react";
import Home from "./components/Home";

function App() {
  return (
    <div className="App">
      <div className="min-h-screen bg-gray-50 p-4">
        <Home />
      </div>
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
