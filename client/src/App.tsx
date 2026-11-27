import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomePage from "./pages/HomePage";
import ClinicoGeralPage from "./pages/ClinicoGeralPage";
import LentesPage from "./pages/LentesPage";
import ImplantesPage from "./pages/ImplantesPage";
import { siteConfig } from "@/config/siteConfig";
import { slugFromPath } from "@/i18n/translations";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [location]);
  return null;
}

function Router() {
  const [location, setLocation] = useLocation();
  useEffect(() => {
    const oldSlug = location.replace(/\/$/, "").split("/").filter(Boolean).at(-1);
    const known = ["clinico-geral", "lentes", "implantes"];
    if (location === "/") setLocation("/pt", { replace: true });
    else if (known.includes(oldSlug ?? "") && !/^\/(pt|es|in)\//.test(location)) setLocation(`/pt/${oldSlug}`, { replace: true });
    else if (!/^\/(pt|es|in)(\/(clinico-geral|lentes|implantes))?\/?$/.test(location)) setLocation("/pt", { replace: true });
  }, [location, setLocation]);

  const [current] = useLocation();
  const slug = slugFromPath(current);
  const Page = slug === "clinico-geral" ? ClinicoGeralPage : slug === "lentes" ? LentesPage : slug === "implantes" ? ImplantesPage : HomePage;
  return (
    <Switch>
      <Route path="/pt"><HomePage /></Route>
      <Route path="/es"><HomePage /></Route>
      <Route path="/in"><HomePage /></Route>
      <Route path="/pt/:slug"><Page /></Route>
      <Route path="/es/:slug"><Page /></Route>
      <Route path="/in/:slug"><Page /></Route>
      <Route><HomePage /></Route>
    </Switch>
  );
}

function App() {
  useEffect(() => {
    const id = siteConfig.gtmId;
    if (!id || !/^GTM-[A-Z0-9]+$/.test(id) || document.getElementById("raoni-gtm-loader")) return;
    const trackingWindow = window as Window & { dataLayer?: Record<string, unknown>[] };
    trackingWindow.dataLayer = trackingWindow.dataLayer || [];
    trackingWindow.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.id = "raoni-gtm-loader";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
    return () => script.remove();
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <ScrollToTop />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
