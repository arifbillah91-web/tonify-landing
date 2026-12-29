// Single place for all contact links. Change here, updates everywhere.
export const WHATSAPP_NUMBER = "923321361713";
export const WHATSAPP_DISPLAY = "+92 332 1361713";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Tonify, I run an agency and would like a free sample."
)}`;

// Working inbox today; change to a tonifyai.com address here once it exists.
export const CONTACT_EMAIL = "tonifyops@gmail.com";
const mailto = (subject: string, body: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const EMAIL_URL = mailto(
  "Free Tonify sample",
  "Hi Tonify, I run an agency and would like a free sample.\n\nAgency name:\nWebsite:"
);
export const DEMO_URL = mailto(
  "Book a Tonify demo",
  "Hi Tonify, I'd like to book a demo.\n\nAgency name:\nTime zone:\nTwo or three times that suit me:"
);

export const INSTAGRAM_HANDLE = "tonifyai";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;

// The app. "Start free trial" is the main call to action across the site.
export const TRIAL_URL = "https://app.tonifyai.com/auth/signup";
export const LOGIN_URL = "https://app.tonifyai.com/login";
// Second option: a free sample made by us, requested on WhatsApp.
export const SAMPLE_URL = WHATSAPP_URL;

// Umami analytics: spread onto a link to record a tap, e.g. {...track("whatsapp_click", "hero")}.
export const track = (event: "trial_click" | "login_click" | "whatsapp_click" | "instagram_click" | "email_click" | "demo_click" | "reel_play", location: string) => ({
  "data-umami-event": event,
  "data-umami-event-location": location,
});
