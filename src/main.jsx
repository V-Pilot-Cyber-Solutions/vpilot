import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
/* V13 premium surface system. Imported after App so it loads after every page stylesheet. */
import "./styles/premium.css";
import "./styles/motion-system.css";
import "./styles/solutions.css";
import "./styles/visuals.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
