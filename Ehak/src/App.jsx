import React from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Main from "./components/Main/Main";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <Main />
    </div>
  );
}
