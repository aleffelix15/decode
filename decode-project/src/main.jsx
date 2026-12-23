import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
/* Fontes servidas pelo próprio site: nenhum outro servidor fica sabendo da visita. */
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-700.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
