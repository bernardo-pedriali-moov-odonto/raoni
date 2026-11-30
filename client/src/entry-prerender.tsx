import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import HomePage from "./pages/HomePage";
import ClinicoGeralPage from "./pages/ClinicoGeralPage";
import LentesPage from "./pages/LentesPage";
import ImplantesPage from "./pages/ImplantesPage";

// Only this build/test entry imports every page eagerly. Never import it from
// the browser entry: renderToString cannot wait for React.lazy boundaries.
const pages = {
  home: HomePage,
  "clinico-geral": ClinicoGeralPage,
  lentes: LentesPage,
  implantes: ImplantesPage,
};

export function PrerenderApp() {
  return <App pages={pages} />;
}

/** Build-time rendering only: the delivered site never needs a Node server. */
export function renderPage(path: string) {
  return renderToString(<Router ssrPath={path}><PrerenderApp /></Router>);
}
