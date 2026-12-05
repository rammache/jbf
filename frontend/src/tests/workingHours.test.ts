import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { resolveWorkingHours } from "../utils/workingHours.js";

describe("resolveWorkingHours", () => {
  it("returns custom working hours configured in admin settings", () => {
    assert.equal(
      resolveWorkingHours("Lun - Sam : 09:30 - 21:30", "Fallback"),
      "Lun - Sam : 09:30 - 21:30"
    );
  });

  it("replaces legacy seeded defaults with the localized fallback", () => {
    assert.equal(resolveWorkingHours("Lun - Sam: 09:00 - 20:00", "Fallback"), "Fallback");
    assert.equal(resolveWorkingHours("Mon - Sat: 9:00 AM - 8:00 PM", "Fallback"), "Fallback");
  });

  it("falls back when working hours are empty or missing", () => {
    assert.equal(resolveWorkingHours("", "Fallback"), "Fallback");
    assert.equal(resolveWorkingHours("   ", "Fallback"), "Fallback");
    assert.equal(resolveWorkingHours(null, "Fallback"), "Fallback");
    assert.equal(resolveWorkingHours(undefined, "Fallback"), "Fallback");
  });
});
