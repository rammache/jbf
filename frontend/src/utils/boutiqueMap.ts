export const BOUTIQUE_MAPS_URL = "https://maps.app.goo.gl/f4i43Ju9Ybd5dEUA8";
export const BOUTIQUE_COORDS = { lat: 33.583846, lng: -7.5717558 };

export function getBoutiqueMapEmbedUrl(language: string): string {
  const hl = language === "ar" ? "ar" : "fr";
  return `https://maps.google.com/maps?q=${BOUTIQUE_COORDS.lat},${BOUTIQUE_COORDS.lng}&hl=${hl}&z=17&output=embed`;
}
