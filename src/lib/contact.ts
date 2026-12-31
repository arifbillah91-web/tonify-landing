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
  "Tonify demo request",
  "Hi Tonify, I'd like to ask for a demo.\n\nAgency name:\nTime zone:\nTwo or three times that suit me:"
);
export const PRO_EMAIL_URL = mailto(
  "Tonify Pro plan",
  "Hi Tonify, I'd like to talk about the Pro plan ($129/month).\n\nAgency name:\nNumber of clients:"
);
export const YEARLY_EMAIL_URL = mailto(
  "Tonify yearly plan",
  "Hi Tonify, I'd like to pay yearly.\n\nAgency name:\nPlan (Starter, Agency or Pro):"
);
export const PRICING_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Tonify, I have a question about your plans."
)}`;

export const INSTAGRAM_HANDLE = "tonifyai";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;

// The app. "Start free trial" is the main call to action across the site.
export const TRIAL_URL = "https://app.tonifyai.com/auth/signup";
export const LOGIN_URL = "https://app.tonifyai.com/login";
// Second option: a free sample made by us, requested on WhatsApp.
export const SAMPLE_URL = WHATSAPP_URL;

// Umami analytics: spread onto a link to record a tap, e.g. {...track("whatsapp_click", "hero")}.
export const track = (event: "trial_click" | "login_click" | "whatsapp_click" | "instagram_click" | "email_click" | "demo_click", location: string) => ({
  "data-umami-event": event,
  "data-umami-event-location": location,
});

// For events that are not a click on a link, such as a video that finishes playing.
export const trackNow = (event: "reel_play" | "reel_finished", data: Record<string, string>) => {
  (window as { umami?: { track?: (name: string, data: Record<string, string>) => void } }).umami?.track?.(event, data);
};
