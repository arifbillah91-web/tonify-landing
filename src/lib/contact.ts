// Single place for all contact links. Change here, updates everywhere.
export const WHATSAPP_NUMBER = "923321361713";
export const WHATSAPP_DISPLAY = "+92 332 1361713";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Tonify, I run an agency and would like a free sample."
)}`;

export const INSTAGRAM_HANDLE = "tonifyai";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;

// Primary call to action for the whole site (app is not live yet).
export const PRIMARY_CTA_URL = WHATSAPP_URL;
export const PRIMARY_CTA_LABEL = "Get a free sample";

// Umami analytics: spread onto a link to record a tap, e.g. {...track("whatsapp_click", "hero")}.
export const track = (event: "whatsapp_click" | "instagram_click", location: string) => ({
  "data-umami-event": event,
  "data-umami-event-location": location,
});
