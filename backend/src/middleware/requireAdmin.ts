import { NextFunction, Request, Response } from "express";
import { prisma } from "../prisma.js";
import { ADMIN_AUTH_COOKIE_NAME, getAdminCookieOptions } from "../utils/authCookie.js";
import { verifyAdminToken } from "../utils/jwt.js";

export type AdminRole = "SUPER_ADMIN" | "ADMIN" | "STAFF";

const ALLOWED_ADMIN_ROLES: readonly AdminRole[] = ["SUPER_ADMIN", "ADMIN", "STAFF"];

export interface AuthenticatedAdmin {
  id: number;
  name: string;
  email: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      admin?: AuthenticatedAdmin;
    }
  }
}

export function requireRole(...allowedRoles: AdminRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const role = req.admin?.role as AdminRole | undefined;
    if (!role || !allowedRoles.includes(role)) {
      res.status(403).json({
        success: false,
        error: "You do not have permission to perform this action."
      });
      return;
    }
    next();
  };
}

export async function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;
  const token = req.cookies?.[ADMIN_AUTH_COOKIE_NAME] || bearerToken;
  const payload = typeof token === "string" ? verifyAdminToken(token) : null;
  const adminId = payload ? Number(payload.sub) : NaN;

  if (!payload || !Number.isInteger(adminId) || adminId <= 0) {
    res.clearCookie(ADMIN_AUTH_COOKIE_NAME, getAdminCookieOptions());
    res.status(401).json({ success: false, error: "You are not signed in." });
    return;
  }

  try {
    const admin = await prisma.adminUser.findUnique({ where: { id: adminId } });

    if (!admin) {
      res.clearCookie(ADMIN_AUTH_COOKIE_NAME, getAdminCookieOptions());
      res.status(401).json({ success: false, error: "You are not signed in." });
      return;
    }

    if (!ALLOWED_ADMIN_ROLES.includes(admin.role as AdminRole)) {
      res.status(403).json({ success: false, error: "Admin access required." });
      return;
    }

    req.admin = {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    };
    res.setHeader("Cache-Control", "no-store");
    next();
  } catch {
    res.status(500).json({ success: false, error: "Unable to verify admin access." });
  }
}
