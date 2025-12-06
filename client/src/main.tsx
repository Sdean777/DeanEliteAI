import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { EngineProvider } from "./context/EngineContext";
createRoot(document.getElementById("root")!).render(
  <EngineProvider>
    <App />
  </EngineProvider>
);