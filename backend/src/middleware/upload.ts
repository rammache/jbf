import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma.js";

export function getUploadsDir(): string {
  if (process.env.UPLOADS_DIR) {
    return path.resolve(process.env.UPLOADS_DIR);
  }
  // In Vercel / serverless environments, /tmp is the only writable directory
  if (process.env.VERCEL) {
    return path.resolve("/tmp/uploads");
  }
  // Fallback to project uploads directory
  const localDefault = path.resolve(process.cwd(), "uploads");
  return localDefault;
}

export const UPLOADS_DIR = getUploadsDir();

// Ensure persistent uploads directory exists
try {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
} catch (_err) {
  // Gracefully ignore directory creation issues in read-only/serverless environments
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    const dir = getUploadsDir();
    try {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    } catch {
      // Ignore directory creation errors and let multer report if unwritable
    }
    cb(null, dir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const randomHex = crypto.randomBytes(8).toString("hex");
    const safeName = `product-${Date.now()}-${randomHex}${ext}`;
    cb(null, safeName);
  }
});

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif"
]);

const ALLOWED_VIDEO_MIME_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/ogg",
  "video/x-m4v"
]);

export const uploadMiddleware = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB per image
  },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid image type: ${file.mimetype}. Allowed: JPG, PNG, WEBP, GIF.`));
    }
  }
});

export const mediaUploadMiddleware = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB per hero image or video
  },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype) || ALLOWED_VIDEO_MIME_TYPES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error(
          `Invalid media type: ${file.mimetype}. Allowed images: JPG, PNG, WEBP, GIF. Allowed videos: MP4, WEBM, MOV, OGG.`
        )
      );
    }
  }
});

let assetTableEnsured = false;

async function ensureUploadedAssetsTable(): Promise<void> {
  if (assetTableEnsured) return;
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "UploadedAsset" (
      "filename" TEXT NOT NULL,
      "mimeType" TEXT NOT NULL,
      "data" BYTEA NOT NULL,
      "sizeBytes" INTEGER NOT NULL,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "UploadedAsset_pkey" PRIMARY KEY ("filename")
    );
  `);
  assetTableEnsured = true;
}

export function getCloudinaryConfig(): { cloudName: string; apiKey: string; apiSecret: string } | null {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (cloudName && apiKey && apiSecret) {
    return { cloudName, apiKey, apiSecret };
  }

  const cloudinaryUrl = process.env.CLOUDINARY_URL?.trim();
  if (cloudinaryUrl) {
    try {
      const parsed = new URL(cloudinaryUrl);
      if (parsed.protocol === "cloudinary:" && parsed.hostname && parsed.username && parsed.password) {
        return {
          cloudName: parsed.hostname,
          apiKey: decodeURIComponent(parsed.username),
          apiSecret: decodeURIComponent(parsed.password)
        };
      }
    } catch {
      // Ignore malformed CLOUDINARY_URL
    }
  }

  return null;
}

const SAFE_ASSET_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;

export interface StoredUploadedAsset {
  mimeType: string;
  data: Buffer;
  sizeBytes: number;
}

export async function getUploadedAsset(filename: string): Promise<StoredUploadedAsset | null> {
  if (!filename || !SAFE_ASSET_FILENAME_RE.test(filename)) {
    return null;
  }

  try {
    await ensureUploadedAssetsTable();
    const rows = await prisma.$queryRaw<
      Array<{ mimeType: string; data: Uint8Array | Buffer; sizeBytes: number }>
    >`
      SELECT "mimeType", "data", "sizeBytes"
      FROM "UploadedAsset"
      WHERE "filename" = ${filename}
      LIMIT 1
    `;
    const row = rows?.[0];
    if (!row || !row.data) return null;

    const data = Buffer.isBuffer(row.data) ? row.data : Buffer.from(row.data);
    return {
      mimeType: row.mimeType || "application/octet-stream",
      data,
      sizeBytes: Number(row.sizeBytes) || data.length
    };
  } catch (err) {
    if (process.env.NODE_ENV !== "test") {
      console.warn("[Uploads] Failed to read asset from database:", err);
    }
    return null;
  }
}

/**
 * Persists an uploaded file to storage:
 * 1. If Cloudinary credentials exist (CLOUDINARY_CLOUD_NAME + CLOUDINARY_API_KEY + CLOUDINARY_API_SECRET or CLOUDINARY_URL),
 *    uploads to Cloudinary and returns the permanent HTTPS CDN URL.
 * 2. Otherwise persists a durable copy in PostgreSQL ("UploadedAsset") alongside the local file
 *    and returns `/uploads/${file.filename}` so serverless environments like Vercel never 404 across invocations.
 */
export async function persistUploadedFile(file: Express.Multer.File): Promise<string> {
  const cloudinary = getCloudinaryConfig();

  if (cloudinary) {
    try {
      const timestamp = Math.floor(Date.now() / 1000);
      const paramsToSign = `folder=jabour_phone&timestamp=${timestamp}${cloudinary.apiSecret}`;
      const signature = crypto.createHash("sha1").update(paramsToSign).digest("hex");

      const fileBuffer = fs.readFileSync(file.path);
      const base64Data = `data:${file.mimetype};base64,${fileBuffer.toString("base64")}`;

      const formData = new URLSearchParams();
      formData.append("file", base64Data);
      formData.append("api_key", cloudinary.apiKey);
      formData.append("timestamp", String(timestamp));
      formData.append("signature", signature);
      formData.append("folder", "jabour_phone");

      const resourceType = file.mimetype.startsWith("video/") ? "video" : "image";
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudinary.cloudName}/${resourceType}/upload`,
        {
          method: "POST",
          body: formData
        }
      );

      if (response.ok) {
        const result = (await response.json()) as { secure_url?: string };
        if (result.secure_url) {
          // Clean up local temp file once safely uploaded to Cloudinary
          try {
            fs.unlinkSync(file.path);
          } catch {
            // Ignore unlink errors
          }
          return result.secure_url;
        }
      } else {
        const errorText = await response.text();
        console.warn(
          `[Cloudinary] Upload failed (${response.status}): ${errorText}. Falling back to persistent storage.`
        );
      }
    } catch (cloudErr) {
      console.warn("[Cloudinary] Upload error, falling back to persistent storage:", cloudErr);
    }
  }

  // Persist into PostgreSQL so /uploads/:filename survives ephemeral serverless /tmp across instances
  if (file.path && fs.existsSync(file.path)) {
    try {
      await ensureUploadedAssetsTable();
      const buffer = fs.readFileSync(file.path);
      await prisma.$executeRaw`
        INSERT INTO "UploadedAsset" ("filename", "mimeType", "data", "sizeBytes", "createdAt")
        VALUES (${file.filename}, ${file.mimetype || "application/octet-stream"}, ${buffer}, ${buffer.length}, NOW())
        ON CONFLICT ("filename") DO UPDATE SET
          "mimeType" = EXCLUDED."mimeType",
          "data" = EXCLUDED."data",
          "sizeBytes" = EXCLUDED."sizeBytes"
      `;
    } catch (dbErr) {
      console.warn("[Uploads] Could not persist asset to database, relying on local disk:", dbErr);
    }
  }

  // Persistent volume / DB-backed URL
  return `/uploads/${file.filename}`;
}

/**
 * Express fallback handler for `/uploads/:filename` when static disk lookup misses
 * (e.g., ephemeral `/tmp/uploads` across serverless Vercel invocations).
 * Supports HTTP byte-range requests required for `<video>` streaming and seeking.
 */
export async function serveUploadedAssetFallback(
  req: Request,
  res: Response,
  next: NextFunction,
  assetLoader: (filename: string) => Promise<StoredUploadedAsset | null> = getUploadedAsset
): Promise<void> {
  try {
    const filename = req.params.filename;
    const asset = await assetLoader(filename);
    if (!asset) {
      return next();
    }

    const total = asset.data.length;
    const range = req.headers.range;

    res.setHeader("Content-Type", asset.mimeType);
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");

    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
      if (!match) {
        res.status(416).setHeader("Content-Range", `bytes */${total}`).end();
        return;
      }

      const startStr = match[1];
      const endStr = match[2];
      let start = startStr ? parseInt(startStr, 10) : 0;
      let end = endStr ? parseInt(endStr, 10) : total - 1;

      if (!startStr && endStr) {
        const suffixLen = parseInt(endStr, 10);
        start = Math.max(0, total - suffixLen);
        end = total - 1;
      }

      if (isNaN(start) || isNaN(end) || start < 0 || end >= total || start > end) {
        res.status(416).setHeader("Content-Range", `bytes */${total}`).end();
        return;
      }

      const chunk = asset.data.subarray(start, end + 1);
      res.status(206);
      res.setHeader("Content-Range", `bytes ${start}-${end}/${total}`);
      res.setHeader("Content-Length", String(chunk.length));
      if (req.method === "HEAD") {
        res.end();
        return;
      }
      res.end(chunk);
      return;
    }

    res.status(200);
    res.setHeader("Content-Length", String(total));
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(asset.data);
  } catch (err) {
    next(err);
  }
}
