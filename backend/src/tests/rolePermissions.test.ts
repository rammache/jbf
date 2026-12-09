import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { requireRole } from "../middleware/requireAdmin.js";

function runRoleMiddleware(
  role: string | undefined,
  allowedRoles: Array<"SUPER_ADMIN" | "ADMIN" | "STAFF">
) {
  let statusCode = 200;
  let jsonBody: any = null;
  let nextCalled = false;

  const req = {
    admin: role
      ? { id: 1, name: "Test User", email: "test@jabourphone.com", role }
      : undefined
  } as any;

  const res = {
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(payload: unknown) {
      jsonBody = payload;
      return this;
    }
  } as any;

  const mw = requireRole(...allowedRoles);
  mw(req, res, () => {
    nextCalled = true;
  });

  return { statusCode, jsonBody, nextCalled };
}

describe("Role-Based Access Control (RBAC)", () => {
  it("allows STAFF only on explicitly permitted roles", () => {
    const allowed = runRoleMiddleware("STAFF", ["SUPER_ADMIN", "ADMIN", "STAFF"]);
    assert.equal(allowed.nextCalled, true);
    assert.equal(allowed.statusCode, 200);

    const deniedAdminRoute = runRoleMiddleware("STAFF", ["SUPER_ADMIN", "ADMIN"]);
    assert.equal(deniedAdminRoute.nextCalled, false);
    assert.equal(deniedAdminRoute.statusCode, 403);
    assert.equal(deniedAdminRoute.jsonBody?.success, false);

    const deniedSuperAdminRoute = runRoleMiddleware("STAFF", ["SUPER_ADMIN"]);
    assert.equal(deniedSuperAdminRoute.nextCalled, false);
    assert.equal(deniedSuperAdminRoute.statusCode, 403);
  });

  it("allows ADMIN on catalog/order routes but denies SUPER_ADMIN-only routes", () => {
    const allowed = runRoleMiddleware("ADMIN", ["SUPER_ADMIN", "ADMIN"]);
    assert.equal(allowed.nextCalled, true);

    const denied = runRoleMiddleware("ADMIN", ["SUPER_ADMIN"]);
    assert.equal(denied.nextCalled, false);
    assert.equal(denied.statusCode, 403);
  });

  it("allows SUPER_ADMIN on all role-protected routes", () => {
    assert.equal(runRoleMiddleware("SUPER_ADMIN", ["SUPER_ADMIN"]).nextCalled, true);
    assert.equal(runRoleMiddleware("SUPER_ADMIN", ["SUPER_ADMIN", "ADMIN"]).nextCalled, true);
    assert.equal(
      runRoleMiddleware("SUPER_ADMIN", ["SUPER_ADMIN", "ADMIN", "STAFF"]).nextCalled,
      true
    );
  });

  it("denies requests when req.admin is missing or has an unknown role", () => {
    assert.equal(runRoleMiddleware(undefined, ["STAFF"]).statusCode, 403);
    assert.equal(runRoleMiddleware("GUEST", ["SUPER_ADMIN", "ADMIN", "STAFF"]).statusCode, 403);
  });

  it("attaches explicit role middleware to every route in backend/src/routes/admin.ts", () => {
    const adminRoutesPath = path.resolve(__dirname, "../routes/admin.ts");
    const content = fs.readFileSync(adminRoutesPath, "utf-8");
    const routeLines = content
      .split(/\r?\n/)
      .filter((line) => /^\s*router\.(get|post|put|patch|delete)\(/.test(line));

    assert.ok(routeLines.length > 0, "Expected admin route definitions");
    for (const line of routeLines) {
      const hasRoleGuard =
        line.includes("superAdminOnly") ||
        line.includes("adminOrSuperAdmin") ||
        line.includes("anyStaffOrAdmin") ||
        line.includes("requireRole(");
      assert.ok(hasRoleGuard, `Route missing explicit role guard: ${line.trim()}`);
    }

    // Verify STAFF is restricted to read-only products/orders and change-password
    const staffLines = routeLines.filter((line) => line.includes("anyStaffOrAdmin"));
    const staffEndpoints = staffLines.map((line) => line.trim());
    assert.deepEqual(
      staffEndpoints.length,
      5,
      `Expected exactly 5 endpoints accessible to STAFF, got: ${staffEndpoints.join("; ")}`
    );
  });
});
