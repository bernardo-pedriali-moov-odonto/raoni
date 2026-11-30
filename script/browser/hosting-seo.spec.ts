import { expect, test, type Page } from "@playwright/test";
import { publicSiteOrigin } from "../../client/src/config/seo";

const languages = [
  { prefix: "pt", language: "pt-BR", label: "Português" },
  { prefix: "es", language: "es", label: "Español" },
  { prefix: "in", language: "en", label: "English" },
] as const;
const slugs = ["", "/clinico-geral", "/lentes", "/implantes"] as const;
const schemaSelector = "#raoni-business-schema";

async function expectMetadata(page: Page, prefix: string, slug: string) {
  const pathname = `/${prefix}${slug}`;
  await expect(page).toHaveURL(new RegExp(`${pathname}$`));
  await expect(page.locator("html")).toHaveAttribute(
    "lang", languages.find(language => language.prefix === prefix)!.language,
  );
  const canonical = page.locator('head link[rel="canonical"]');
  await expect(canonical).toHaveCount(1);
  await expect(canonical).toHaveAttribute("href", `${publicSiteOrigin}${pathname}`);
  const alternates = page.locator('head link[rel="alternate"][hreflang]');
  await expect(alternates).toHaveCount(4);
  for (const { prefix, language } of [
    ...languages, { prefix: "pt", language: "x-default" },
  ]) {
    const alternate = alternates.and(page.locator(`[hreflang="${language}"]`));
    await expect(alternate).toHaveCount(1);
    await expect(alternate).toHaveAttribute("href", `${publicSiteOrigin}/${prefix}${slug}`);
  }
  await expect(page.locator(schemaSelector)).toHaveCount(1);
  await expect(page.locator(`head script${schemaSelector}`)).toHaveAttribute("type", "application/ld+json");
}

test.beforeEach(async ({ context, baseURL }) => {
  // Fonts/maps are not part of this contract; keep tests independent of third
  // parties without intercepting any local HTML, scripts, styles or images.
  await context.route("**/*", route => new URL(route.request().url()).origin === baseURL
    ? route.continue() : route.abort());
});

test.describe("exported HTML before JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  for (const { prefix } of languages) {
    for (const slug of slugs) {
      test(`${prefix}${slug || "/home"} contains its own metadata and clinic identity`, async ({ page }) => {
        const response = await page.goto(`/${prefix}${slug}`);
        expect(response?.status()).toBe(200);
        await expectMetadata(page, prefix, slug);
        const schema = JSON.parse(await page.locator(schemaSelector).textContent() ?? "");
        expect(schema["@id"]).toBe(`${publicSiteOrigin}/#clinic`);
        expect(schema.url).toBe(publicSiteOrigin);
        expect(schema.contactPoint.availableLanguage).toEqual(["pt-BR", "es", "en"]);
      });
    }
  }
});

test("clinic node and identity survive route/language changes and back/forward", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));

  // Pause the built entry script so the reference really is the exported
  // script, not a replacement silently created during React startup.
  let releaseEntry!: () => void;
  const entryGate = new Promise<void>(resolve => { releaseEntry = resolve; });
  await page.route("**/*.js", async route => {
    await entryGate;
    await route.continue();
  });
  await page.goto("/pt", { waitUntil: "commit" });
  await page.locator(schemaSelector).waitFor({ state: "attached" });
  const original = await page.locator(schemaSelector).elementHandle();
  const exportedRootChild = await page.locator("#root > :first-child").elementHandle();
  expect(original).not.toBeNull();
  expect(exportedRootChild).not.toBeNull();
  const originalJson = JSON.parse(await original!.textContent() ?? "");
  expect(originalJson["@id"]).toBe(`${publicSiteOrigin}/#clinic`);
  expect(originalJson.url).toBe(publicSiteOrigin);

  const violations = await page.evaluateHandle(node => {
    const failures: string[] = [];
    new MutationObserver(records => {
      if (document.querySelectorAll("#raoni-business-schema").length !== 1) failures.push("schema count changed");
      if (document.getElementById("raoni-business-schema") !== node) failures.push("original schema replaced");
      for (const record of records) {
        if ([...record.removedNodes].some(removed => removed === node || removed.contains(node))) {
          failures.push("original schema removed");
        }
      }
    }).observe(document.head, { childList: true, subtree: true });
    return failures;
  }, original!);
  releaseEntry();
  // The language controls already exist in SSR HTML; wait for React to replace
  // that tree before clicking, so a slow startup cannot drop the first click.
  await expect.poll(() => exportedRootChild!.evaluate(node => node.isConnected)).toBe(false);

  async function verify(prefix: string, slug: string) {
    await expectMetadata(page, prefix, slug);
    // The selected control proves React has activated the current route.
    const label = languages.find(language => language.prefix === prefix)!.label;
    await expect(page.locator("header").getByRole("button", { name: label, exact: true })
      .filter({ visible: true })).toHaveAttribute("aria-pressed", "true");
    expect(await original!.evaluate(node => node === document.getElementById("raoni-business-schema"))).toBe(true);
    expect(JSON.parse(await original!.textContent() ?? "")).toEqual(originalJson);
    expect(await violations.jsonValue()).toEqual([]);
    expect(errors).toEqual([]);
  }

  await verify("pt", "");
  const history = [{ prefix: "pt", slug: "" }];
  let prefix = "pt";
  for (const slug of slugs) {
    if (slug) {
      await page.locator(`header a[href="/${prefix}${slug}"]:visible`).click();
      await verify(prefix, slug);
      history.push({ prefix, slug });
    }
    // Every page visits all three languages, including returning to PT.
    for (const language of languages.filter(language => language.prefix !== prefix)) {
      await page.locator("header").getByRole("button", { name: language.label, exact: true })
        .filter({ visible: true }).click();
      prefix = language.prefix;
      await verify(prefix, slug);
      history.push({ prefix, slug });
    }
  }
  // Return through an actual Home tab, not page.goto or history.pushState.
  await page.locator(`header a[href="/${prefix}"]:visible`).last().click();
  await verify(prefix, "");
  history.push({ prefix, slug: "" });

  for (const target of history.slice(0, -1).reverse()) {
    await page.goBack();
    await verify(target.prefix, target.slug);
  }
  for (const target of history.slice(1)) {
    await page.goForward();
    await verify(target.prefix, target.slug);
  }
});
