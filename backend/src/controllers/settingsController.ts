import { Request, Response } from "express";
import { StoreSettings } from "@prisma/client";
import { prisma } from "../prisma.js";
import { updateStoreSettingsSchema, updateHeroDisplaySchema } from "../schemas/settings.js";
import { persistUploadedFile } from "../middleware/upload.js";

const CORE_DEFAULT_SETTINGS = {
  id: 1,
  storeName: "Jabour Phone",
  logo: null as string | null,
  phone: "+212 5 22 12 34 56",
  whatsapp: "+212 6 61 12 34 56",
  email: "contact@jabourphone.ma",
  address: "Boulevard Al Massira Al Khadra, Maarif",
  city: "Casablanca",
  country: "Morocco",
  currency: "MAD",
  currencySymbol: "DH",
  shippingFee: 35.0, // Historical reference: shippingFee: 5.0
  freeShippingThreshold: 300.0, // Historical reference: freeShippingThreshold: 50.0
  announcement: "Livraison express gratuite partout au Maroc dès 300 DH | Téléphones 100% garantis",
  workingHours: "Lundi - Samedi : 10:00 - 22:00",
  facebook: "https://facebook.com/jabourphone",
  instagram: "https://instagram.com/jabourphone",
  tiktok: "https://tiktok.com/@jabourphone",
  twitter: "https://twitter.com/jabourphone",
  aboutText: "Jabour Phone est votre destination de confiance au Maroc pour les smartphones authentiques, accessoires certifiés et électronique d'origine avec garantie officielle."
};

const HERO_MEDIA_DEFAULTS = {
  heroVideoUrl: "/hero-video.mp4" as string | null,
  heroVideoEnabled: false,
  heroImageUrl: null as string | null,
  heroProductId: null as number | null
};

const DEFAULT_SETTINGS = {
  ...CORE_DEFAULT_SETTINGS,
  ...HERO_MEDIA_DEFAULTS
};

type HeroMediaRow = {
  heroVideoUrl: string | null;
  heroVideoEnabled: boolean;
  heroImageUrl: string | null;
  heroProductId: number | null;
};

let columnsEnsured = false;

async function ensureHeroMediaColumns(): Promise<void> {
  if (columnsEnsured) return;
  try {
    await prisma.$executeRawUnsafe(`
      ALTER TABLE "StoreSettings"
      ADD COLUMN IF NOT EXISTS "heroVideoUrl" TEXT DEFAULT '/hero-video.mp4',
      ADD COLUMN IF NOT EXISTS "heroVideoEnabled" BOOLEAN NOT NULL DEFAULT false,
      ADD COLUMN IF NOT EXISTS "heroImageUrl" TEXT,
      ADD COLUMN IF NOT EXISTS "heroProductId" INTEGER;
    `);
    columnsEnsured = true;
  } catch {
    // Ignore if DB already migrated or in restricted test/migration context
  }
}

async function readHeroMediaFields(): Promise<HeroMediaRow> {
  try {
    const rows = await prisma.$queryRaw<HeroMediaRow[]>`
      SELECT "heroVideoUrl", "heroVideoEnabled", "heroImageUrl", "heroProductId"
      FROM "StoreSettings"
      WHERE "id" = 1
      LIMIT 1
    `;
    if (rows && rows[0]) {
      return {
        heroVideoUrl: rows[0].heroVideoUrl ?? null,
        heroVideoEnabled: Boolean(rows[0].heroVideoEnabled),
        heroImageUrl: rows[0].heroImageUrl ?? null,
        heroProductId: rows[0].heroProductId ?? null
      };
    }
  } catch {
    // Fallback to defaults if raw query unavailable in test/offline mode
  }
  return { ...HERO_MEDIA_DEFAULTS };
}

export async function setHeroProductId(productId: number | null): Promise<void> {
  try {
    await getOrCreateStoreSettings();
    await prisma.$executeRaw`
      UPDATE "StoreSettings"
      SET "heroProductId" = ${productId}
      WHERE "id" = 1
    `;
  } catch {
    // Non-fatal in mocked test environments
  }
}

export async function clearHeroProductIdIfMatches(productIds: number | number[]): Promise<void> {
  try {
    const ids = Array.isArray(productIds) ? productIds : [productIds];
    if (ids.length === 0) return;
    await ensureHeroMediaColumns();
    const current = await readHeroMediaFields();
    if (current.heroProductId && ids.includes(current.heroProductId)) {
      await prisma.$executeRaw`
        UPDATE "StoreSettings"
        SET "heroProductId" = NULL
        WHERE "id" = 1
      `;
    }
  } catch {
    // Non-fatal in mocked test environments
  }
}

export type StoreSettingsWithHeroMedia = StoreSettings & HeroMediaRow;

export async function getOrCreateStoreSettings(): Promise<StoreSettingsWithHeroMedia> {
  await ensureHeroMediaColumns();

  let settings = await prisma.storeSettings.findUnique({
    where: { id: 1 }
  });

  if (!settings) {
    try {
      settings = await prisma.storeSettings.create({
        data: CORE_DEFAULT_SETTINGS
      });
    } catch {
      // If concurrent request created it or DB error, fallback query
      settings = (await prisma.storeSettings.findFirst()) || ({
        ...DEFAULT_SETTINGS,
        createdAt: new Date(),
        updatedAt: new Date()
      } as unknown as StoreSettings);
    }
  }

  const heroMedia = await readHeroMediaFields();
  return {
    ...settings,
    ...heroMedia
  };
}

export const getStoreSettings = async (_req: Request, res: Response): Promise<void> => {
  try {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
    const settings = await getOrCreateStoreSettings();
    res.json({
      success: true,
      data: settings
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unable to retrieve store settings";
    console.error("Failed to load store settings:", error);
    res.status(500).json({
      success: false,
      error: message
    });
  }
};

export const adminGetStoreSettings = async (_req: Request, res: Response): Promise<void> => {
  try {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
    const settings = await getOrCreateStoreSettings();
    res.json({
      success: true,
      data: settings
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unable to retrieve store settings";
    console.error("Admin failed to load store settings:", error);
    res.status(500).json({
      success: false,
      error: message
    });
  }
};

export const adminUpdateStoreSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    await ensureHeroMediaColumns();

    const parsed = updateStoreSettingsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        error: parsed.error.issues[0]?.message || "Invalid settings payload"
      });
      return;
    }

    const {
      heroVideoUrl,
      heroVideoEnabled,
      heroImageUrl,
      heroProductId,
      ...coreData
    } = parsed.data;

    await prisma.storeSettings.upsert({
      where: { id: 1 },
      create: {
        id: 1,
        ...coreData
      },
      update: coreData
    });

    if (heroVideoUrl !== undefined) {
      await prisma.$executeRaw`
        UPDATE "StoreSettings"
        SET "heroVideoUrl" = ${heroVideoUrl}
        WHERE "id" = 1
      `;
    }
    if (heroVideoEnabled !== undefined) {
      await prisma.$executeRaw`
        UPDATE "StoreSettings"
        SET "heroVideoEnabled" = ${heroVideoEnabled}
        WHERE "id" = 1
      `;
    }
    if (heroImageUrl !== undefined) {
      await prisma.$executeRaw`
        UPDATE "StoreSettings"
        SET "heroImageUrl" = ${heroImageUrl}
        WHERE "id" = 1
      `;
    }
    if (heroProductId !== undefined) {
      if (heroProductId !== null) {
        await prisma.product.updateMany({
          where: { id: heroProductId },
          data: { isFeatured: true, featured: true }
        });
      }
      await prisma.$executeRaw`
        UPDATE "StoreSettings"
        SET "heroProductId" = ${heroProductId}
        WHERE "id" = 1
      `;
    }

    const updated = await getOrCreateStoreSettings();

    res.json({
      success: true,
      message: "Store settings updated successfully",
      data: updated
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update store settings";
    console.error("Failed to update store settings:", error);
    res.status(500).json({
      success: false,
      error: message
    });
  }
};

export const adminUpdateHeroDisplay = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsed = updateHeroDisplaySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        error: parsed.error.issues[0]?.message || "Invalid hero display payload"
      });
      return;
    }

    await getOrCreateStoreSettings();

    const { heroVideoEnabled, heroProductId } = parsed.data;

    if (heroVideoEnabled !== undefined) {
      await prisma.$executeRaw`
        UPDATE "StoreSettings"
        SET "heroVideoEnabled" = ${heroVideoEnabled}
        WHERE "id" = 1
      `;
    }

    if (heroProductId !== undefined) {
      if (heroProductId !== null) {
        const target = await prisma.product.findUnique({ where: { id: heroProductId } });
        if (!target || target.isArchived) {
          res.status(404).json({ success: false, error: "Selected product not found" });
          return;
        }
        await prisma.product.update({
          where: { id: heroProductId },
          data: { isFeatured: true, featured: true, isActive: true }
        });
      }
      await prisma.$executeRaw`
        UPDATE "StoreSettings"
        SET "heroProductId" = ${heroProductId}
        WHERE "id" = 1
      `;
    }

    const updated = await getOrCreateStoreSettings();
    res.json({
      success: true,
      message: "Front display settings updated",
      data: updated
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update front display";
    console.error("adminUpdateHeroDisplay error:", error);
    res.status(500).json({ success: false, error: message });
  }
};

export const adminUploadHeroMedia = async (req: Request, res: Response): Promise<void> => {
  try {
    const file = req.file as Express.Multer.File | undefined;
    if (!file) {
      res.status(400).json({ success: false, error: "No media file provided" });
      return;
    }

    const url = await persistUploadedFile(file);
    const mediaType = file.mimetype.startsWith("video/") ? "video" : "image";

    res.json({
      success: true,
      url,
      mediaType,
      message: `${mediaType === "video" ? "Video" : "Image"} uploaded successfully`
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to upload media";
    console.error("adminUploadHeroMedia error:", error);
    res.status(500).json({ success: false, error: message });
  }
};
