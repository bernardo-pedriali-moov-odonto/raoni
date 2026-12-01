import assert from "node:assert/strict";
import { afterEach, after, test } from "node:test";
import { createElement } from "react";
import { Window } from "happy-dom";

const browser = new Window({
  url: "https://raoni.example/pt",
  settings: { disableIframePageLoading: true, disableCSSFileLoading: true, disableJavaScriptFileLoading: true },
});
for (const key of ["window", "document", "navigator", "HTMLElement", "HTMLInputElement", "Element", "Node", "Event", "MouseEvent", "KeyboardEvent", "MutationObserver", "IntersectionObserver", "ResizeObserver", "SVGElement", "location", "history", "NodeFilter", "HTMLButtonElement", "DocumentFragment", "CustomEvent"] as const) {
  Object.defineProperty(globalThis, key, { configurable: true, value: key === "window" ? browser : browser[key] });
}
for (const key of ["getComputedStyle", "requestAnimationFrame", "cancelAnimationFrame", "addEventListener", "removeEventListener"] as const) {
  Object.defineProperty(globalThis, key, { configurable: true, value: browser[key].bind(browser) });
}
Object.defineProperty(globalThis, "IS_REACT_ACT_ENVIRONMENT", { configurable: true, writable: true, value: true });
Reflect.deleteProperty(browser.Element.prototype, "animate");
browser.HTMLElement.prototype.scrollIntoView = () => {};
browser.HTMLElement.prototype.setPointerCapture = () => {};
browser.HTMLElement.prototype.releasePointerCapture = () => {};
let scrollRequests = 0;
browser.scrollTo = () => { scrollRequests++; };

const { render, screen, fireEvent, cleanup, within, act } = await import("@testing-library/react");
const { Router } = await import("wouter");
const { memoryLocation } = await import("wouter/memory-location");
const { PrerenderApp: App } = await import("../entry-prerender");
const { default: LazyApp } = await import("../App");
const { pageSlugFromPath } = await import("../lib/pageLoading");
const { siteConfig, whatsappLink } = await import("../config/siteConfig");
const { translations, implantOptions, localizedWhatsApp, localePath } = await import("../i18n/translations");
const { pageMetadata } = await import("../config/seo");
const { getTriageMessage, getImplantSolutionMessage } = await import("../lib/specialtyInteractions");
const { BeforeAfterSlider } = await import("../components/specialty/BeforeAfterSlider");

afterEach(cleanup);
after(async () => { await browser.happyDOM.close(); });

function page(path = "/pt") {
  const route = memoryLocation({ path, record: true });
  return { ...render(createElement(Router, { hook: route.hook }, createElement(App))), route };
}
const lastPath = (route: ReturnType<typeof memoryLocation>) => route.history?.at(-1);
const contactIn = (container: HTMLElement) => within(container.querySelector<HTMLElement>("#agendar")!);
const waMessages = (container: HTMLElement) => [...container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]')].map(link => new URL(link.href).searchParams.get("text") ?? "");

test("lazy browser routes load complete pages in all 12 destinations", async () => {
  for (const locale of ["pt", "es", "en"] as const) {
    for (const slug of ["home", "clinico-geral", "lentes", "implantes"] as const) {
      const route = memoryLocation({ path: localePath(locale, slug) });
      const { container, unmount } = render(createElement(Router, { hook: route.hook }, createElement(LazyApp)));
      const copy = translations[locale];
      await screen.findByRole("heading", { level: 1, name: slug === "home" ? copy.home.headline : copy.specialty[slug].headline });
      assert.equal(container.querySelectorAll("main").length, 1);
      assert.equal(container.querySelector("#agendar")?.getAttribute("data-page-origin"), slug);
      assert.equal(document.title, pageMetadata(locale, slug).title);
      assert.equal(container.querySelector('[role="status"]'), null);
      unmount();
    }
  }
  for (const path of ["/pt/unknown", "/es/toString", "/in/__proto__", "/missing-page"]) {
    assert.equal(pageSlugFromPath(path), "home");
  }
});

test("lazy navigation keeps mobile menu and language switching functional", async () => {
  const route = memoryLocation({ path: "/pt", record: true });
  const { container } = render(createElement(Router, { hook: route.hook }, createElement(LazyApp)));
  await screen.findByRole("heading", { level: 1, name: translations.pt.home.headline });
  for (const slug of ["lentes", "implantes", "clinico-geral", "home"] as const) {
    fireEvent.click(container.querySelector("#mobile-navigation-toggle")!);
    assert.equal(container.querySelector("#mobile-navigation-toggle")?.getAttribute("aria-expanded"), "true");
    fireEvent.click(within(container.querySelector<HTMLElement>("#mobile-navigation")!).getByRole("link", { name: translations.pt.nav[slug], exact: true }));
    await screen.findByRole("heading", { level: 1, name: slug === "home" ? translations.pt.home.headline : translations.pt.specialty[slug].headline });
    assert.equal(lastPath(route), localePath("pt", slug));
    assert.equal(container.querySelector("#mobile-navigation-toggle")?.getAttribute("aria-expanded"), "false");
  }
  fireEvent.click(container.querySelector("#mobile-navigation-toggle")!);
  fireEvent.click(within(container.querySelector<HTMLElement>("#mobile-navigation")!).getByRole("button", { name: "English", exact: true }));
  await screen.findByRole("heading", { level: 1, name: translations.en.home.headline });
  assert.equal(lastPath(route), "/in");
  assert.equal(document.documentElement.lang, "en");
  assert.equal(container.querySelector("#mobile-navigation-toggle")?.getAttribute("aria-expanded"), "false");
});

test("root, legacy links, unknown paths and trailing slash reach safe localized pages", () => {
  for (const [path, expected] of [["/", "/pt"], ["/lentes", "/pt/lentes"], ["/implantes", "/pt/implantes"], ["/clinico-geral", "/pt/clinico-geral"], ["/missing-page", "/pt"]]) {
    const { route, unmount } = page(path);
    assert.equal(lastPath(route), expected);
    assert.equal(screen.getAllByRole("main").length, 1);
    unmount();
  }
  const { container } = page("/es/lentes/");
  assert.equal(container.querySelector("h1")?.textContent, translations.es.specialty.lentes.headline);
});

test("language selector preserves the specialty, active state, metadata and WhatsApp language", () => {
  const { container, route } = page("/pt/lentes");
  for (const [code, language, label] of [["es", "es", "Español"], ["en", "en", "English"], ["pt", "pt-BR", "Português"]] as const) {
    const nav = within(screen.getByRole("navigation", { name: translations[code === "es" ? "pt" : code === "en" ? "es" : "en"].navLabel }));
    fireEvent.click(nav.getByRole("button", { name: label, exact: true }));
    assert.equal(lastPath(route), localePath(code, "lentes"));
    assert.equal(document.documentElement.lang, language);
    assert.equal(document.title, translations[code].specialty.lentes.title);
    assert.equal(container.querySelector("h1")?.textContent, translations[code].specialty.lentes.headline);
    assert.ok(waMessages(container).includes(localizedWhatsApp(code, "lpLentes")));
    assert.equal(within(screen.getByRole("navigation", { name: translations[code].navLabel })).getByRole("button", { name: label, exact: true }).getAttribute("aria-pressed"), "true");
  }
});

test("navigation switches complete pages and keeps the selected locale", () => {
  const { container, route } = page("/es");
  for (const slug of ["lentes", "implantes", "clinico-geral", "home"] as const) {
    const before = scrollRequests;
    const nav = within(screen.getByRole("navigation", { name: translations.es.navLabel }));
    fireEvent.click(nav.getByRole("link", { name: translations.es.nav[slug], exact: true }));
    assert.equal(lastPath(route), localePath("es", slug));
    assert.equal(container.querySelectorAll("main").length, 1);
    assert.equal(container.querySelector("#agendar")?.getAttribute("data-page-origin"), slug);
    assert.equal(container.querySelector("form"), null);
    assert.ok(scrollRequests > before);
  }
});

test("SEO metadata follows all 12 routes without duplicate or stale language alternatives", () => {
  const { route } = page("/pt");
  for (const locale of ["pt", "es", "en"] as const) {
    for (const slug of ["home", "clinico-geral", "lentes", "implantes"] as const) {
      act(() => route.navigate(localePath(locale, slug)));
      const metadata = pageMetadata(locale, slug);
      assert.equal(document.documentElement.lang, metadata.language);
      assert.equal(document.title, metadata.title);
      assert.equal(document.querySelector('meta[name="description"]')?.getAttribute("content"), metadata.description);
      assert.equal(document.querySelector('meta[property="og:url"]')?.getAttribute("content"), metadata.canonical);
      assert.equal(document.querySelector('meta[property="og:locale"]')?.getAttribute("content"), metadata.ogLocale);
      assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 1);
      assert.equal(document.querySelector('link[rel="canonical"]')?.getAttribute("href"), metadata.canonical);
      assert.equal(document.querySelectorAll('link[rel="alternate"][hreflang]').length, 4);
      for (const alternate of metadata.alternates) {
        assert.equal(document.querySelector(`link[hreflang="${alternate.language}"]`)?.getAttribute("href"), alternate.href);
      }
    }
  }
});

test("implant options update indication, stages and four distinct messages in all languages", () => {
  for (const locale of ["pt", "es", "en"] as const) {
    const { container, unmount } = page(localePath(locale, "implantes"));
    for (const solution of implantOptions[locale]) {
      fireEvent.click(screen.getByRole("tab", { name: new RegExp(solution.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) }));
      const panel = screen.getByRole("tabpanel", { name: new RegExp(solution.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) });
      assert.ok(panel.textContent?.includes(solution.description));
      assert.ok(panel.textContent?.includes(solution.indication));
      assert.ok(panel.textContent?.includes(solution.stages));
      assert.ok(waMessages(container).includes(getImplantSolutionMessage(solution.id, locale)));
    }
    unmount();
  }
});

test("triage supports multiple selections and sends only localized selected reasons", () => {
  for (const locale of ["pt", "es", "en"] as const) {
    const copy = translations[locale];
    const { container, unmount } = page(localePath(locale, "clinico-geral"));
    const reasons = copy.triage.reasons;
    const choice = screen.getByRole("button", { name: reasons[0], exact: true });
    fireEvent.click(choice);
    fireEvent.click(screen.getByRole("button", { name: reasons[3], exact: true }));
    assert.equal(choice.getAttribute("aria-pressed"), "true");
    assert.ok(waMessages(container).includes(getTriageMessage([reasons[0], reasons[3]], locale)));
    fireEvent.click(choice);
    assert.ok(waMessages(container).includes(getTriageMessage([reasons[3]], locale)));
    unmount();
  }
});

test("switching languages cannot leak previously selected Portuguese triage text", () => {
  const { container } = page("/pt/clinico-geral");
  fireEvent.click(screen.getByRole("button", { name: translations.pt.triage.reasons[0], exact: true }));
  fireEvent.click(within(screen.getByRole("navigation", { name: translations.pt.navLabel })).getByRole("button", { name: "English", exact: true }));
  assert.ok(waMessages(container).every(message => !message.includes(translations.pt.triage.reasons[0])));
  assert.ok(waMessages(container).every(message => message.startsWith("Hello")));
});

test("Home Hero retains visible copy and working action links while its photo stays static", () => {
  const { container } = page("/pt");
  const hero = container.querySelector<HTMLElement>("#hero")!;
  const image = within(hero).getByRole("img");
  assert.equal(image.getAttribute("src"), "/images/clinica-planejamento.jpg");
  assert.ok(image.getAttribute("alt")?.includes("planejamento"));
  const heading = within(hero).getByRole("heading", { level: 1, name: translations.pt.home.headline });
  assert.ok(!heading.classList.contains("sr-only"));
  assert.ok(hero.textContent?.includes(translations.pt.home.subheadline));
  assert.equal(within(hero).getByRole("link", { name: translations.pt.home.appointment }).getAttribute("href"), whatsappLink(localizedWhatsApp("pt", "default")));
  assert.equal(within(hero).getByRole("link", { name: translations.pt.home.explore }).getAttribute("href"), "#treatments");
  assert.ok(container.querySelector("#agendar"));
  assert.ok(container.querySelector("#treatments"));
  assert.equal(hero.querySelector("button, [tabindex], [aria-roledescription], blockquote"), null);
  fireEvent.click(image);
  fireEvent.keyDown(hero, { key: "ArrowRight" });
  assert.equal(image.getAttribute("src"), "/images/clinica-planejamento.jpg");
  assert.equal(screen.queryByRole("dialog"), null);
  assert.ok(container.querySelector("#clinic .clinic-gallery-marquee"));
});

test("journey selects the viewport-center circle without automatically expanding details", async () => {
  const { container } = page("/pt/clinico-geral");
  const circles = [...container.querySelectorAll<HTMLElement>("[data-journey-index] button > span:first-child")];
  const buttons = circles.map(circle => circle.closest<HTMLButtonElement>("button")!);
  assert.equal(buttons.length, 6);
  let centerIndex = 0;
  circles.forEach((circle, index) => {
    circle.getBoundingClientRect = () => ({ top: window.innerHeight / 2 + (index - centerIndex) * 100 - 21.5, height: 43 } as DOMRect);
  });
  fireEvent.click(buttons[3]);
  assert.equal(buttons[3].getAttribute("aria-expanded"), "true");
  const scroll = async () => { await act(async () => { fireEvent.scroll(window); await new Promise(resolve => window.requestAnimationFrame(resolve)); }); };
  centerIndex = 3.6; await scroll();
  assert.equal(buttons[4].getAttribute("aria-current"), "step");
  assert.equal(buttons[3].getAttribute("aria-expanded"), "true");
  assert.equal(buttons[4].getAttribute("aria-expanded"), "false");
  centerIndex = 5; await scroll();
  assert.equal(buttons[5].getAttribute("aria-current"), "step");
  assert.equal(buttons[3].getAttribute("aria-expanded"), "true");
});

test("Street View and map tabs work with keyboard and keep only the active iframe", () => {
  const { container } = page("/in");
  const contact = contactIn(container);
  const tabs = within(contact.getByRole("tablist")).getAllByRole("tab");
  assert.equal(tabs.length, 2);
  let frame = container.querySelector<HTMLIFrameElement>("#location iframe")!;
  assert.equal(frame.src, siteConfig.address.streetViewEmbedUrl);
  assert.equal(frame.getAttribute("loading"), "lazy");
  fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
  assert.equal(tabs[1].getAttribute("aria-selected"), "true");
  assert.equal(container.querySelectorAll("#location iframe").length, 1);
  assert.ok(container.querySelector<HTMLIFrameElement>("#location iframe")?.src.includes("output=embed"));
  fireEvent.click(tabs[0]);
  assert.equal(container.querySelector<HTMLIFrameElement>("#location iframe")?.src, siteConfig.address.streetViewEmbedUrl);
  assert.ok(contact.getByRole("link", { name: /Google Maps/ }));
});

test("restored clinic marquee exposes five originals and clickable duplicates", () => {
  const { container } = page("/pt");
  const gallery = container.querySelector<HTMLElement>("#clinic")!;
  const thumbnails = within(gallery).getAllByRole("button", { name: /Ampliar foto:/ });
  assert.equal(thumbnails.length, 5);
  assert.ok(gallery.querySelector(".clinic-gallery-marquee"));
  assert.equal(gallery.querySelector("[data-clinic-carousel]"), null);
  fireEvent.click(thumbnails[0]);
  let dialog = screen.getByRole("dialog");
  assert.ok(dialog.querySelector('img[src="/images/clinica-recepcao.jpg"]'));
  fireEvent.click(within(dialog).getByRole("button", { name: translations.pt.gallery.prev }));
  assert.ok(dialog.querySelector('img[src="/images/clinico-atendimento.jpg"]'));
  fireEvent.click(within(dialog).getByRole("button", { name: translations.pt.gallery.close }));
  fireEvent.click(gallery.querySelector(".clinic-gallery-duplicate")!.firstElementChild!);
  dialog = screen.getByRole("dialog");
  assert.ok(dialog.querySelector('img[src="/images/clinica-recepcao.jpg"]'));
  fireEvent.click(within(dialog).getByRole("button", { name: translations.pt.gallery.close }));
  assert.equal(screen.queryByRole("dialog"), null);
});

test("restored institutional gallery follows the page language", () => {
  for (const locale of ["pt", "es", "en"] as const) {
    const { container, unmount } = page(localePath(locale, "home"));
    const copy = translations[locale].gallery;
    const section = container.querySelector<HTMLElement>("#clinic")!;
    assert.ok(section.textContent?.includes(copy.title));
    fireEvent.click(within(section).getAllByRole("button", { name: new RegExp(`^${copy.enlarge}:`) })[0]);
    const dialog = screen.getByRole("dialog");
    assert.ok(within(dialog).getByRole("button", { name: copy.prev }));
    assert.ok(within(dialog).getByRole("button", { name: copy.next }));
    fireEvent.click(within(dialog).getByRole("button", { name: copy.close }));
    unmount();
  }
});

test("BeforeAfterSlider stays interactive in editorial fallback and opens/closes the AMPLIAR lightbox", () => {
  const item = siteConfig.specialtyAssets.lentes.cases[0];
  const { container } = render(createElement(Router, { ssrPath: "/pt/lentes" }, createElement(BeforeAfterSlider, { item })));
  const slider = screen.getByRole("slider");
  assert.equal(slider.getAttribute("aria-valuenow"), "50");
  fireEvent.keyDown(slider, { key: "ArrowRight", shiftKey: true });
  assert.equal(slider.getAttribute("aria-valuenow"), "55");
  fireEvent.click(screen.getByRole("button", { name: "Ampliar" }));
  const dialog = screen.getByRole("dialog");
  assert.ok(within(dialog).getByRole("slider"));
  fireEvent.keyDown(window, { key: "Escape" });
  assert.equal(screen.queryByRole("dialog"), null);
  fireEvent.load(container.querySelector(`img[src="${item.before}"]`)!);
  fireEvent.load(container.querySelector(`img[src="${item.after}"]`)!);
  assert.ok(container.querySelector(`img[src="${item.before}"]`)?.className.includes("opacity-100"));
  assert.ok(container.querySelector(`img[src="${item.after}"]`)?.className.includes("opacity-100"));
});
