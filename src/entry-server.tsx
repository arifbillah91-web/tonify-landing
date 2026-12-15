import { renderToString } from "react-dom/server";
import App from "./App";

export { PAGE_META, ROUTES, SITE_URL } from "./lib/seo";

export function render(path: string): string {
  return renderToString(<App path={path} />);
}
