const LEGACY_DEFAULT_HOURS = new Set([
  "Lun - Sam: 09:00 - 20:00",
  "Mon - Sat: 9:00 AM - 8:00 PM"
]);

/**
 * Resolves the store's working hours for storefront display, replacing
 * legacy seeded placeholder strings with the active language fallback.
 */
export function resolveWorkingHours(
  workingHours: string | null | undefined,
  fallback: string
): string {
  const trimmed = workingHours?.trim();
  if (trimmed && !LEGACY_DEFAULT_HOURS.has(trimmed)) {
    return trimmed;
  }
  return fallback;
}
