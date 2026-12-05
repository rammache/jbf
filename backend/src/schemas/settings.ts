import { z } from "zod";

export const updateStoreSettingsSchema = z.object({
  storeName: z.string().min(1, "Store name is required").max(100),
  logo: z.string().nullable().optional(),
  phone: z.string().min(5, "Phone number is required").max(50),
  whatsapp: z.string().min(5, "WhatsApp number is required").max(50),
  email: z.string().email("Invalid email address"),
  address: z.string().min(1, "Address is required").max(200),
  city: z.string().min(1, "City is required").max(100),
  country: z.string().min(1, "Country is required").max(100),
  currency: z.string().min(1, "Currency code is required").max(10),
  currencySymbol: z.string().min(1, "Currency symbol is required").max(5),
  shippingFee: z.number().min(0, "Shipping fee cannot be negative"),
  freeShippingThreshold: z.number().min(0, "Threshold cannot be negative"),
  announcement: z.string().max(255).default(""),
  facebook: z.string().nullable().optional(),
  instagram: z.string().nullable().optional(),
  tiktok: z.string().nullable().optional(),
  twitter: z.string().nullable().optional(),
  workingHours: z.string().max(100).default("Lundi - Samedi : 10:00 - 22:00"),
  aboutText: z.string().nullable().optional(),
  heroVideoUrl: z.string().max(500).nullable().optional(),
  heroVideoEnabled: z.boolean().optional(),
  heroImageUrl: z.string().max(500).nullable().optional(),
  heroProductId: z.number().int().positive().nullable().optional()
});

export const updateHeroDisplaySchema = z.object({
  heroVideoEnabled: z.boolean().optional(),
  heroProductId: z.number().int().positive().nullable().optional()
});

export type UpdateStoreSettingsInput = z.infer<typeof updateStoreSettingsSchema>;
export type UpdateHeroDisplayInput = z.infer<typeof updateHeroDisplaySchema>;
