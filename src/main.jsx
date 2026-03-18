import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./app/App.jsx";
import { initialState } from "./app/initial-state.jsx";
import { StateManager } from "./state-manager.jsx";

createRoot(document.getElementById("root")).render(
  <StateManager initialState={initialState}>
    <App />
  </StateManager>,
);
