import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "./pages/Home";
import SpecialtyLanding from "./pages/SpecialtyLanding";
import { siteConfig } from "@/config/siteConfig";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const timer = window.setTimeout(() => {
      if (hash) {
        document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }, 40);
    return () => window.clearTimeout(timer);
  }, [location]);
  return null;
}

function Router() {
  const [location, setLocation] = useLocation();
  useEffect(() => {
    if (location !== "/" && !["/clinico-geral", "/lentes", "/implantes"].includes(location)) {
      setLocation("/", { replace: true });
    }
  }, [location, setLocation]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/clinico-geral"><SpecialtyLanding key="clinico-geral" slug="clinico-geral" /></Route>
      <Route path="/lentes"><SpecialtyLanding key="lentes" slug="lentes" /></Route>
      <Route path="/implantes"><SpecialtyLanding key="implantes" slug="implantes" /></Route>
      <Route><Home /></Route>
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
