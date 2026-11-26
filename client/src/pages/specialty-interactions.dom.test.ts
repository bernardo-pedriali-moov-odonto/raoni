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
  "location", "history", "NodeFilter", "HTMLButtonElement", "DocumentFragment", "CustomEvent",
] as const) {
  Object.defineProperty(globalThis, key, { configurable: true, value: key === "window" ? browser : browser[key] });
}
for (const key of ["getComputedStyle", "requestAnimationFrame", "cancelAnimationFrame", "addEventListener", "removeEventListener"] as const) {
  Object.defineProperty(globalThis, key, { configurable: true, value: browser[key].bind(browser) });
}
Object.defineProperty(globalThis, "IS_REACT_ACT_ENVIRONMENT", { configurable: true, writable: true, value: true });
// Use Framer's JS driver: Happy DOM rejects pending Web Animations on teardown.
Reflect.deleteProperty(browser.Element.prototype, "animate");
browser.HTMLElement.prototype.scrollIntoView = () => {};
let scrollRequests = 0;
browser.scrollTo = () => { scrollRequests++; };

const { render, screen, fireEvent, cleanup, within, act } = await import("@testing-library/react");
const { Router } = await import("wouter");
const { memoryLocation } = await import("wouter/memory-location");
const { default: App } = await import("../App");
const { default: LentesPage } = await import("./LentesPage");
const { default: ImplantesPage } = await import("./ImplantesPage");
const { default: ClinicoGeralPage } = await import("./ClinicoGeralPage");
const { siteConfig } = await import("../config/siteConfig");
const { BeforeAfterSlider } = await import("../components/specialty/BeforeAfterSlider");
const { ClinicVideo } = await import("../components/sections/ClinicVideo");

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
    const panel = document.getElementById(`solution-panel-${solution.id}`);
    assert.ok(panel);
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
  const hero = container.querySelector('img[src="/images/hero-clinica-geral.jpg"]');
  assert.ok(hero);
  assert.ok(!container.textContent?.includes("Aguardando: hero-clinica-geral.jpg"));
  fireEvent.error(hero);
  assert.ok(container.textContent?.includes("Aguardando: hero-clinica-geral.jpg"));
  assert.ok(container.querySelector('img[src="/images/equipe-03.jpg"]'));
});

test("case comparison stays unavailable on missing images and works once both images load", () => {
  const { container } = render(createElement(Router, { ssrPath: "/implantes" }, createElement(ImplantesPage)));
  const pair = siteConfig.specialtyAssets.implantes.cases[0];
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
  assert.ok(screen.getByRole("slider", { name: /REABILITAÇÃO COMPLETA/i }).hasAttribute("disabled"));
  assert.ok(container.querySelector(`img[src="${siteConfig.specialtyAssets.implantes.cases[1].before}"]`));
});

test("Lentes does not render before/after comparisons", () => {
  const { container } = render(createElement(Router, { ssrPath: "/lentes" }, createElement(LentesPage)));
  assert.equal(screen.queryByRole("slider"), null);
  for (const pair of siteConfig.specialtyAssets.lentes.cases) {
    assert.equal(container.querySelector(`img[src="${pair.before}"]`), null);
    assert.equal(container.querySelector(`img[src="${pair.after}"]`), null);
  }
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
  const tabs = within(screen.getByRole("tablist", { name: "Opções de reabilitação" })).getAllByRole("tab");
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
    assert.equal(container.querySelector("#agendar")?.getAttribute("data-page-origin"), slug);
    assert.equal(container.querySelector("form"), null);
    assert.equal(browser.document.title, siteConfig.landingPages[slug].title);
    assert.equal(container.querySelectorAll("main").length, 1);
    assert.equal(container.querySelector("#team"), null);
    assert.ok(scrollRequests > count);
  }
  fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
  const mobile = within(screen.getByRole("navigation", { name: "Páginas" }));
  fireEvent.click(mobile.getByRole("link", { name: "Início", exact: true }));
  assert.ok(container.querySelector("#team"));
  assert.equal(container.querySelector("#agendar")?.getAttribute("data-page-origin"), "home");
  assert.equal(screen.getByRole("button", { name: "Abrir menu" }).getAttribute("aria-expanded"), "false");
});

test("direct contact keeps contextual WhatsApp and switches facade/map with keyboard support", () => {
  const { container } = render(createElement(Router, { ssrPath: "/clinico-geral" }, createElement(ClinicoGeralPage)));
  const contact = container.querySelector<HTMLElement>("#agendar");
  assert.ok(contact);
  assert.equal(contact.querySelector("form, input, select, textarea"), null);
  const whatsapp = within(contact).getByRole("link", { name: /Conversar pelo WhatsApp/i });
  assert.equal(new URL(whatsapp.getAttribute("href")!).searchParams.get("text"), siteConfig.whatsappMessages.lpClinicoGeral);
  assert.equal(within(contact).getByRole("link", { name: siteConfig.instagramHandle }).getAttribute("href"), siteConfig.instagramUrl);
  const facade = within(contact).getByRole("tab", { name: "Fachada (Street View)" });
  const map = within(contact).getByRole("tab", { name: "Mapa Interativo" });
  assert.equal(facade.getAttribute("aria-selected"), "true");
  const streetView = within(contact).getByTitle("Street View 360° da Alameda Grajaú, 614, em Alphaville");
  assert.equal(streetView.getAttribute("src"), siteConfig.address.streetViewEmbedUrl);
  assert.equal(streetView.getAttribute("loading"), "lazy");
  assert.equal(contact.querySelector('img[src="/images/clinica-streetview.jpg"]'), null);
  fireEvent.keyDown(facade, { key: "ArrowRight" });
  assert.equal(map.getAttribute("aria-selected"), "true");
  assert.ok(within(contact).getByTitle("Mapa da Raoni Odontologia Estética em Alphaville"));
  fireEvent.click(facade);
  assert.equal(facade.getAttribute("aria-selected"), "true");
  assert.ok(within(contact).getByTitle("Street View 360° da Alameda Grajaú, 614, em Alphaville"));
  assert.ok(within(contact).getByRole("link", { name: /Abrir rotas no Google Maps/i }));
});

test("comparison supports mouse and touch dragging and keeps missing pairs safely disabled", () => {
  const pair = siteConfig.specialtyAssets.implantes.cases[0];
  const { container } = render(createElement(BeforeAfterSlider, { item: pair }));
  const slider = screen.getByRole("slider") as HTMLInputElement;
  const frame = container.querySelector<HTMLElement>(".specialty-case-frame")!;
  assert.ok(slider.disabled);
  assert.ok(frame.textContent?.includes("implantes-caso-01-antes.jpg"));
  assert.ok(frame.textContent?.includes("implantes-caso-01-depois.jpg"));
  fireEvent.load(container.querySelector(`img[src="${pair.before}"]`)!);
  fireEvent.load(container.querySelector(`img[src="${pair.after}"]`)!);
  assert.equal(slider.disabled, false);
  frame.getBoundingClientRect = () => ({ left: 100, width: 400 } as DOMRect);
  let captured = false;
  frame.setPointerCapture = () => { captured = true; };
  frame.hasPointerCapture = () => captured;
  frame.releasePointerCapture = () => { captured = false; };
  function pointer(type: string, pointerType: string, clientX: number) {
    const event = new browser.Event(type, { bubbles: true });
    Object.defineProperties(event, { pointerType: { value: pointerType }, pointerId: { value: 1 }, clientX: { value: clientX } });
    fireEvent(frame, event);
  }
  for (const pointerType of ["mouse", "touch"]) {
    pointer("pointerdown", pointerType, 200);
    assert.equal(slider.value, "25");
    pointer("pointermove", pointerType, 400);
    assert.equal(slider.value, "75");
    pointer("pointerup", pointerType, 400);
    assert.equal(captured, false);
  }
});

test("scroll selects the circle nearest the viewport midpoint without changing descriptions", async () => {
    const { container } = render(createElement(Router, { ssrPath: "/clinico-geral" }, createElement(ClinicoGeralPage)));
    const steps = [...container.querySelectorAll<HTMLElement>("[data-journey-index]")];
    const buttons = steps.map(step => step.querySelector("button")!);
    let centerIndex = 3;
    steps.forEach((step, index) => {
      step.querySelector<HTMLElement>(".specialty-step-number")!.getBoundingClientRect = () => ({
        top: browser.innerHeight / 2 + (index - centerIndex) * 90 - 21.5,
        height: 43,
      } as DOMRect);
    });
    const scroll = async () => {
      await act(async () => {
        fireEvent.scroll(browser);
        await new Promise(resolve => browser.requestAnimationFrame(() => resolve(null)));
      });
    };
    await scroll();
    assert.equal(buttons[3].getAttribute("aria-current"), "step");
    assert.equal(buttons[3].getAttribute("aria-expanded"), "false");
    assert.equal(buttons[0].getAttribute("aria-expanded"), "true");
    fireEvent.click(buttons[3]);
    centerIndex = 3.6;
    await scroll();
    assert.equal(buttons[4].getAttribute("aria-current"), "step");
    assert.equal(buttons[3].getAttribute("aria-expanded"), "true");
    centerIndex = 5;
    await scroll();
    assert.equal(buttons[5].getAttribute("aria-current"), "step");
    assert.equal(buttons[5].getAttribute("aria-expanded"), "false");
    assert.equal(buttons[3].getAttribute("aria-expanded"), "true");
    centerIndex = 3.4;
    await scroll();
    assert.equal(buttons[3].getAttribute("aria-current"), "step");
    fireEvent.click(buttons[3]);
    assert.equal(buttons[3].getAttribute("aria-expanded"), "false");
});

test("bento gallery includes five photos and the lightbox navigates and closes", () => {
  const { container } = render(createElement(ClinicVideo));
  const thumbnails = within(container).getAllByRole("button", { name: /Ampliar foto:/ });
  assert.equal(thumbnails.length, 5);
  assert.ok(thumbnails[0].querySelector('img[src="/images/clinica-recepcao.jpg"]'));
  assert.ok(thumbnails[4].querySelector(`img[src="${siteConfig.clinicGalleryFifthPhoto}"]`));
  fireEvent.click(thumbnails[0]);
  const dialog = screen.getByRole("dialog");
  assert.ok(dialog.querySelector('img[src="/images/clinica-recepcao.jpg"]'));
  fireEvent.click(within(dialog).getByRole("button", { name: "Foto anterior" }));
  assert.ok(dialog.querySelector(`img[src="${siteConfig.clinicGalleryFifthPhoto}"]`));
  fireEvent.click(within(dialog).getByRole("button", { name: "Próxima foto" }));
  assert.ok(dialog.querySelector('img[src="/images/clinica-recepcao.jpg"]'));
  fireEvent.click(within(dialog).getByRole("button", { name: "Fechar galeria" }));
  assert.equal(screen.queryByRole("dialog"), null);
});
