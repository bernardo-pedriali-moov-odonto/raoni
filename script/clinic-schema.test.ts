import assert from "node:assert/strict";
import { test } from "node:test";
import { Window } from "happy-dom";
import { siteConfig } from "../client/src/config/siteConfig";
import { clinicSchema, clinicSchemaId, clinicSchemaJson, syncClinicSchema } from "../client/src/config/clinicSchema";
import { hostingRoutes, localizedHtml } from "./hosting-seo";
import { validateClinicSchema } from "./validate-hosting";

const template = '<html lang="pt-BR"><head><title>Clinic</title></head><body><div id="root"></div></body></html>';

test("clinic schema exposes only confirmed identity, contact, address and languages", () => {
  const schema = clinicSchema();
  assert.equal(schema["@context"], "https://schema.org");
  assert.deepEqual(schema["@type"], ["Dentist", "MedicalClinic"]);
  assert.equal(schema["@id"], `${siteConfig.publicUrl}/#clinic`);
  assert.equal(schema.url, siteConfig.publicUrl);
  assert.equal(schema.name, siteConfig.brandName);
  assert.equal(schema.telephone, `+${siteConfig.whatsappNumber}`);
  assert.deepEqual(schema.sameAs, [siteConfig.instagramUrl]);
  assert.deepEqual(schema.contactPoint.availableLanguage, ["pt-BR", "es", "en"]);
  assert.equal(schema.contactPoint.telephone, schema.telephone);
  assert.equal(schema.contactPoint["@type"], "ContactPoint");
  assert.deepEqual(schema.address, {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.zipCode,
    addressCountry: siteConfig.address.country,
  });
  assert.deepEqual(Object.keys(schema).sort(), [
    "@context", "@type", "@id", "name", "url", "telephone", "sameAs", "address", "contactPoint",
  ].sort());
  assert.ok(!clinicSchemaJson().includes("[INSERIR"));
});

test("clinic JSON is safe in raw HTML script text and preserves its original values", () => {
  const original = siteConfig.brandName;
  try {
    siteConfig.brandName = 'Clinic </script><script>alert("x")</script> & \u2028\u2029';
    const json = clinicSchemaJson();
    assert.ok(!/[<>&\u2028\u2029]/.test(json));
    assert.equal(JSON.parse(json).name, siteConfig.brandName);
  } finally {
    siteConfig.brandName = original;
  }
});

test("every exported route contains one inert schema and client sync reuses it", async () => {
  for (const route of hostingRoutes) {
    const browser = new Window();
    try {
      browser.document.write(localizedHtml(template, route.locale, route.slug, "<main>Clinic</main>"));
      const document = browser.document as unknown as Document;
      validateClinicSchema(document, route.path);
      const original = document.getElementById(clinicSchemaId);
      for (let i = 0; i < 3; i++) syncClinicSchema(document);
      validateClinicSchema(document, route.path);
      assert.equal(document.getElementById(clinicSchemaId), original);
    } finally {
      await browser.happyDOM.close();
    }
  }
});

test("client-only rendering keeps one clinic schema across repeated page updates", async () => {
  const browser = new Window();
  try {
    const document = browser.document as unknown as Document;
    for (const route of hostingRoutes) {
      syncClinicSchema(document);
      validateClinicSchema(document, route.path);
    }
  } finally {
    await browser.happyDOM.close();
  }
});

test("validation rejects missing, duplicate, malformed, stale and unconfirmed schema", async () => {
  const valid = clinicSchema();
  const variants = [
    "",
    `<script id="${clinicSchemaId}" type="application/ld+json">{broken</script>`,
    ...[
      { ...valid, url: "https://incorrect.example" },
      { ...valid, aggregateRating: { ratingValue: 5 } },
      { ...valid, employee: { name: siteConfig.technicalResponsible.name } },
      { ...valid, contactPoint: { ...valid.contactPoint, availableLanguage: ["pt-BR"] } },
    ].map(value => `<script id="${clinicSchemaId}" type="application/ld+json">${JSON.stringify(value)}</script>`),
    Array(2).fill(`<script id="${clinicSchemaId}" type="application/ld+json">${clinicSchemaJson()}</script>`).join(""),
  ];
  for (const markup of variants) {
    const browser = new Window();
    try {
      browser.document.head.innerHTML = markup;
      assert.throws(() => validateClinicSchema(browser.document as unknown as Document, "invalid"));
    } finally {
      await browser.happyDOM.close();
    }
  }
});
