import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BOUTIQUE_COORDS, BOUTIQUE_MAPS_URL, getBoutiqueMapEmbedUrl } from "../utils/boutiqueMap.js";

const frontendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

describe("BoutiqueMap & Footer layout", () => {
  it("builds localized Google Maps embed URLs with exact Jabour Phone coordinates", () => {
    assert.equal(BOUTIQUE_MAPS_URL, "https://maps.app.goo.gl/f4i43Ju9Ybd5dEUA8");
    assert.equal(BOUTIQUE_COORDS.lat, 33.583846);
    assert.equal(BOUTIQUE_COORDS.lng, -7.5717558);

    const frUrl = getBoutiqueMapEmbedUrl("fr");
    assert.ok(frUrl.includes("33.583846,-7.5717558"));
    assert.ok(frUrl.includes("hl=fr"));
    assert.ok(frUrl.includes("output=embed"));

    const arUrl = getBoutiqueMapEmbedUrl("ar");
    assert.ok(arUrl.includes("33.583846,-7.5717558"));
    assert.ok(arUrl.includes("hl=ar"));
    assert.ok(arUrl.includes("output=embed"));
  });

  it("embeds BoutiqueMap in Shop and Contact pages", () => {
    const shopContent = fs.readFileSync(path.join(frontendDir, "pages/Shop.tsx"), "utf-8");
    const contactContent = fs.readFileSync(path.join(frontendDir, "pages/Contact.tsx"), "utf-8");

    assert.ok(shopContent.includes("<BoutiqueMap"), "Shop page must render BoutiqueMap");
    assert.ok(contactContent.includes("<BoutiqueMap"), "Contact page must render BoutiqueMap");
    assert.equal(
      contactContent.includes("https://maps.google.com\""),
      false,
      "Contact page should not use placeholder maps.google.com link"
    );
  });

  it("uses balanced centered layout and RTL-safe bottom bar in Footer and flex-1 main in StorefrontLayout", () => {
    const footerContent = fs.readFileSync(path.join(frontendDir, "components/Footer.tsx"), "utf-8");
    const layoutContent = fs.readFileSync(path.join(frontendDir, "layouts/StorefrontLayout.tsx"), "utf-8");

    assert.ok(footerContent.includes("max-w-7xl mx-auto"), "Footer should center content with max-w-7xl");
    assert.ok(footerContent.includes("lg:grid-cols-12"), "Footer should use balanced 12-col grid on desktop");
    assert.ok(footerContent.includes("md:text-start"), "Footer bottom bar should use RTL-safe md:text-start");
    assert.ok(footerContent.includes("t(\"footer.copyright\")"), "Footer should localize copyright text");
    assert.ok(layoutContent.includes("flex-1"), "StorefrontLayout main should grow with flex-1");
  });
});
