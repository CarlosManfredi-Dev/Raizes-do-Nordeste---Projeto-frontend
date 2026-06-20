import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { CartProvider } from "./context/CartContext";
import { FidelidadeProvider } from "./context/FidelidadeContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <FidelidadeProvider>
        <App />
      </FidelidadeProvider>
    </CartProvider>
  </React.StrictMode>,
);
