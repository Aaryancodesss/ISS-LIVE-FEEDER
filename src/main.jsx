import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "rgba(10, 18, 36, 0.88)",
            color: "#eef6ff",
            border: "1px solid rgba(114, 246, 255, 0.18)",
            backdropFilter: "blur(20px)",
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
