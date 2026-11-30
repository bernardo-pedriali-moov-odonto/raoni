import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./components/sections/HeroCarousel.css";
import { preloadPage } from "./lib/pageLoading";

preloadPage(window.location.pathname).then(() => {
  createRoot(document.getElementById("root")!).render(<App />);
});
