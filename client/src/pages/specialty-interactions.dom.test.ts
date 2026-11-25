import assert from "node:assert/strict";
import { afterEach, after, test } from "node:test";
import { createElement } from "react";
import { Window } from "happy-dom";

// Install browser globals before importing ReactDOM and Wouter.
const browser = new Window({
  url: "https://raoni.example/",
  settings: {
    disableIframePageLoading: true,
    disableCSSFileLoading: true,
    disableJavaScriptFileLoading: true,
  },
});
for (const key of [
  "window", "document", "navigator", "HTMLElement", "HTMLInputElement", "Element", "Node",
  "Event", "MouseEvent", "KeyboardEvent", "MutationObserver", "IntersectionObserver", "ResizeObserver", "SVGElement",
  "location", "history",
] as const) {
  Object.defineProperty(globalThis, key, { configurable: true, value: key === "window" ? browser : browser[key] });
}
for (const key of ["getComputedStyle", "requestAnimationFrame", "cancelAnimationFrame", "addEventListener", "removeEventListener"] as const) {
  Object.defineProperty(globalThis, key, { configurable: true, value: browser[key].bind(browser) });
}
Object.defineProperty(globalThis, "IS_REACT_ACT_ENVIRONMENT", { configurable: true, writable: true, value: true });
browser.HTMLElement.prototype.scrollIntoView = () => {};
let scrollRequests = 0;
browser.scrollTo = () => { scrollRequests++; };

const { render, screen, fireEvent, cleanup, within } = await import("@testing-library/react");
const { Router } = await import("wouter");
const { memoryLocation } = await import("wouter/memory-location");
const { default: App } = await import("../App");
const { default: LentesPage } = await import("./LentesPage");
const { default: ImplantesPage } = await import("./ImplantesPage");
const { default: ClinicoGeralPage } = await import("./ClinicoGeralPage");
const { siteConfig } = await import("../config/siteConfig");

afterEach(cleanup);
after(async () => { await browser.happyDOM.close(); });

function linksWithMessage(container: HTMLElement, phrase: string) {
  return [...container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]')]
    .filter(link => new URL(link.href).searchParams.get("text")?.includes(phrase));
}

test("implant tabs replace the indication, stages and personalized WhatsApp message", () => {
  const { container } = render(createElement(Router, { ssrPath: "/implantes" }, createElement(ImplantesPage)));
  for (const solution of siteConfig.implantSolutions) {
    const tab = screen.getByRole("tab", { name: solution.label });
    fireEvent.click(tab);
    assert.equal(tab.getAttribute("aria-selected"), "true");
    const panel = screen.getByRole("tabpanel");
    assert.ok(panel.textContent?.includes(solution.description));
    assert.ok(panel.textContent?.includes(solution.indication));
    assert.ok(panel.textContent?.includes(solution.stages));
    assert.ok(linksWithMessage(container, solution.whatsappMessage).length >= 1);
  }
});

test("triage supports multiple reasons, updates WhatsApp and removes deselected reasons", () => {
  const { container } = render(createElement(Router, { ssrPath: "/clinico-geral" }, createElement(ClinicoGeralPage)));
  const first = siteConfig.generalTriageReasons[0];
  const second = siteConfig.generalTriageReasons[3];
  const firstButton = screen.getByRole("button", { name: first });
  const secondButton = screen.getByRole("button", { name: second });
  fireEvent.click(firstButton);
  fireEvent.click(secondButton);
  assert.equal(firstButton.getAttribute("aria-pressed"), "true");
  assert.equal(secondButton.getAttribute("aria-pressed"), "true");
  assert.ok(linksWithMessage(container, first).some(link => new URL(link.href).searchParams.get("text")?.includes(second)));
  fireEvent.click(firstButton);
  assert.equal(firstButton.getAttribute("aria-pressed"), "false");
  assert.equal(linksWithMessage(container, first).length, 0);
  assert.ok(linksWithMessage(container, second).length >= 1);
});

test("failed new photographs get explicit themed fallbacks without replacing the clinician photo", () => {
  const { container } = render(createElement(Router, { ssrPath: "/clinico-geral" }, createElement(ClinicoGeralPage)));
  const hero = container.querySelector('img[src="/images/clinico-hero.jpg"]');
  assert.ok(hero);
  assert.ok(!container.textContent?.includes("Aguardando: clinico-hero.jpg"));
  fireEvent.error(hero);
  assert.ok(container.textContent?.includes("Aguardando: clinico-hero.jpg"));
  assert.ok(container.querySelector('img[src="/images/equipe-03.jpg"]'));
});

test("case comparison stays unavailable on missing images and works once both images load", () => {
  const { container } = render(createElement(Router, { ssrPath: "/lentes" }, createElement(LentesPage)));
  const pair = siteConfig.specialtyAssets.lentes.cases[0];
  const before = container.querySelector(`img[src="${pair.before}"]`);
  const afterImage = container.querySelector(`img[src="${pair.after}"]`);
  assert.ok(before);
  assert.ok(afterImage);
  const slider = screen.getByRole("slider", { name: new RegExp(pair.title, "i") });
  assert.ok(slider.hasAttribute("disabled"));
  fireEvent.load(before);
  assert.ok(slider.hasAttribute("disabled"));
  fireEvent.load(afterImage);
  assert.ok(!slider.hasAttribute("disabled"));
  fireEvent.change(slider, { target: { value: "72" } });
  assert.equal((slider as HTMLInputElement).value, "72");
  assert.ok(container.querySelector(".specialty-case-after")?.getAttribute("style")?.includes("72%"));
  fireEvent.click(screen.getByRole("tab", { name: "Caso 02" }));
  assert.ok(screen.getByRole("slider", { name: /Caso 02/i }).hasAttribute("disabled"));
  assert.ok(container.querySelector(`img[src="${siteConfig.specialtyAssets.lentes.cases[1].before}"]`));
});

test("the six-step journey expands and collapses the selected step", () => {
  const { container } = render(createElement(Router, { ssrPath: "/clinico-geral" }, createElement(ClinicoGeralPage)));
  const steps = [...container.querySelectorAll<HTMLButtonElement>("#jornada button")];
  assert.equal(steps.length, 6);
  assert.equal(steps[0].getAttribute("aria-expanded"), "true");
  fireEvent.click(steps[5]);
  assert.equal(steps[0].getAttribute("aria-expanded"), "false");
  assert.equal(steps[5].getAttribute("aria-expanded"), "true");
  assert.ok(steps[5].textContent?.includes("Orientações e retornos"));
  fireEvent.click(steps[5]);
  assert.equal(steps[5].getAttribute("aria-expanded"), "false");
});

test("implant solution tabs can be activated with arrows and Home/End keys", () => {
  render(createElement(Router, { ssrPath: "/implantes" }, createElement(ImplantesPage)));
  const tabs = screen.getAllByRole("tab");
  tabs[0].focus();
  fireEvent.keyDown(tabs[0], { key: "ArrowDown" });
  assert.equal(browser.document.activeElement, tabs[1]);
  assert.equal(tabs[1].getAttribute("aria-selected"), "true");
  fireEvent.keyDown(tabs[1], { key: "End" });
  assert.equal(browser.document.activeElement, tabs[3]);
  fireEvent.keyDown(tabs[3], { key: "Home" });
  assert.equal(browser.document.activeElement, tabs[0]);
});

test("desktop and mobile route links swap complete pages and request scrolling to the top", () => {
  const route = memoryLocation({ path: "/" });
  const { container } = render(createElement(Router, { hook: route.hook }, createElement(App)));
  for (const [label, slug] of [["Lentes", "lentes"], ["Implantes", "implantes"], ["Clínico Geral", "clinico-geral"]] as const) {
    const count = scrollRequests;
    const nav = within(screen.getByRole("navigation", { name: "Navegação principal" }));
    fireEvent.click(nav.getByRole("link", { name: label, exact: true }));
    assert.equal(within(screen.getByRole("navigation", { name: "Navegação principal" })).getByRole("link", { name: label, exact: true }).getAttribute("aria-current"), "page");
    assert.equal(container.querySelector<HTMLInputElement>('input[name="pageOrigin"]')?.value, slug);
    assert.equal(browser.document.title, siteConfig.landingPages[slug].title);
    assert.equal(container.querySelectorAll("main").length, 1);
    assert.equal(container.querySelector("#team"), null);
    assert.ok(scrollRequests > count);
  }
  fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
  const mobile = within(screen.getByRole("navigation", { name: "Páginas" }));
  fireEvent.click(mobile.getByRole("link", { name: "Início", exact: true }));
  assert.ok(container.querySelector("#team"));
  assert.equal(container.querySelector<HTMLInputElement>('input[name="pageOrigin"]')?.value, "home");
  assert.equal(screen.getByRole("button", { name: "Abrir menu" }).getAttribute("aria-expanded"), "false");
});
