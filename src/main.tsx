import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { normalizePath } from "./lib/seo";
import "./index.css";

const container = document.getElementById("root")!;
const app = <App path={normalizePath(window.location.pathname)} />;

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
