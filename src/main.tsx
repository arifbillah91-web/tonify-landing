import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { normalizePath } from "./lib/seo";
import "./index.css";
import "./redesign.css";

// Visit any page with ?notrack=1 once to stop counting your own visits on that device
// (?notrack=0 turns counting back on).
try {
  const flag = new URLSearchParams(window.location.search).get("notrack");
  if (flag === "1") localStorage.setItem("umami.disabled", "1");
  if (flag === "0") localStorage.removeItem("umami.disabled");
} catch {
  /* storage unavailable: ignore */
}

const container = document.getElementById("root")!;
const app = <App path={normalizePath(window.location.pathname)} />;

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
