import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// 5.3.0 Here, we need to import the necessary components for React Router to use in our project. ↓
import {BrowserRouter, Routes, Route} from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* 5.3.1 Then we'll put the main component "App" into "Route" and wrap it with "Routes" and "BrowserRouter". And for the "path" attribute of "Route" we'll use "/*" that will allow us to have nested routes. */}
    {/* (Go to [frontend/src/App.js]) */}
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<App/>}/>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
