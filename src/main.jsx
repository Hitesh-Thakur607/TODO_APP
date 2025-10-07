import React, { useState } from "react";
// import ReactDOM from "react-dom/client";
import App from "./App";
// import "./styles/app.css";
// import "./styles/header.css";
import { createRoot } from 'react-dom/client';
import { createContext } from "react";
// import { useContext } from "react"; 
// export const server = "https://nodejs-todoapp.onrender.com/api/v1";
const rootElement = document.getElementById('root');
if (!window.__APP_ROOT__) {
  window.__APP_ROOT__ = createRoot(rootElement);
}
export const Context = createContext({ isAuthenticated: false });
// 
const AppWrapper = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // const [loading, setLoading] = useState(false);
  const [user,setUser]=useState();
  return (
    <Context.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        user,setUser
      }}
    >
      <App />
    </Context.Provider>
  );
};

window.__APP_ROOT__.render(
  <React.StrictMode> {/* Fix: Use React.StrictMode instead of StrictMode */}
    <AppWrapper />
  </React.StrictMode>
);