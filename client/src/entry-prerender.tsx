import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";

/** Build-time rendering only: the delivered site never needs a Node server. */
export function renderPage(path: string) {
  return renderToString(<Router ssrPath={path}><App /></Router>);
}
