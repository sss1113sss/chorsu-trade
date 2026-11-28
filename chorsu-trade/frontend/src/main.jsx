import "./storagePolyfill.js";
import React from "react";
import ReactDOM from "react-dom/client";
import HorecaMarketplace from "./HorecaMarketplace.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HorecaMarketplace />
  </React.StrictMode>
);
