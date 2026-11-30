import { Switch, Route, useLocation } from "wouter";
import { Suspense, useEffect, type ComponentType } from "react";
import { lazyPages, pageSlugFromPath } from "./lib/pageLoading";
import { siteConfig } from "@/config/siteConfig";
import { localeFromPath, type PageSlug } from "@/i18n/translations";

type PageComponents = Record<PageSlug, ComponentType>;

function PageLoading() {
  const [location] = useLocation();
  const label = { pt: "Carregando página…", es: "Cargando página…", en: "Loading page…" }[localeFromPath(location)];
  return <div role="status" className="grid min-h-screen place-items-center bg-background text-foreground">{label}</div>;
}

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

function Router({ pages }: { pages: PageComponents }) {
  const [location, setLocation] = useLocation();
  useEffect(() => {
    const oldSlug = location.replace(/\/$/, "").split("/").filter(Boolean).at(-1);
    const known = ["clinico-geral", "lentes", "implantes"];
    if (location === "/") setLocation("/pt", { replace: true });
    else if (known.includes(oldSlug ?? "") && !/^\/(pt|es|in)\//.test(location)) setLocation(`/pt/${oldSlug}`, { replace: true });
    else if (!/^\/(pt|es|in)(\/(clinico-geral|lentes|implantes))?\/?$/.test(location)) setLocation("/pt", { replace: true });
  }, [location, setLocation]);

  const [current] = useLocation();
  const slug = pageSlugFromPath(current);
  const Page = pages[slug];
  const HomePage = pages.home;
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

function App({ pages = lazyPages }: { pages?: PageComponents }) {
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
    <Suspense fallback={<PageLoading />}>
      <ScrollToTop />
      <Router pages={pages} />
    </Suspense>
  );
}

export default App;
