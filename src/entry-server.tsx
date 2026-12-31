import { renderToString } from "react-dom/server";
import App from "./App";

export { NOT_FOUND_META, PAGE_META, ROUTES, SITE_URL, lastModified, articleMeta } from "./lib/seo";

export function render(path: string): string {
  return renderToString(<App path={path} />);
}
