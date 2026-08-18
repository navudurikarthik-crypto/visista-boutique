// Single source of truth for the boutique's public-facing contact details.
// Navbar, Hero, Contact, Footer and the order-confirmation page all import
// from here instead of hardcoding their own copies — change a value once,
// it updates everywhere.
//
// Still TODO: store hours (not yet confirmed) and the Facebook link (not
// yet confirmed — currently a guess, may not be real).

export const STORE_NAME = "Visista by Neelu";

// Digits only, country code first, no "+", no spaces — e.g. "919876543210"
// for +91 98765 43210. Used to build every wa.me link on the site.
export const WHATSAPP_NUMBER = "919490478924";

// Same number used for both call and WhatsApp — update PHONE_DISPLAY
// separately if the boutique ever uses a different number for calls.
export const PHONE_DISPLAY = "+91 94904 78924";
export const PHONE_HREF = `tel:+${WHATSAPP_NUMBER}`;

export const STORE_ADDRESS =
  "Vengalrao Nagar, Siddhartha Nagar Rd Number 3, Plot No. 54, Hyderabad 500038";

export const STORE_HOURS_WEEKDAY = "Mon – Sat : 10:30 AM – 8:00 PM"; // TODO: confirm
export const STORE_HOURS_SUNDAY = "Sunday : 11:00 AM – 6:00 PM"; // TODO: confirm

export const INSTAGRAM_HANDLE = "visista_by_neelu";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
export const FACEBOOK_URL = "https://facebook.com/visistabyneelu"; // TODO: confirm or remove — not verified
export const YOUTUBE_URL = "https://youtube.com/@visista_by_neelu";

export const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${STORE_NAME}, ${STORE_ADDRESS}`
)}`;

/** Build a wa.me link, optionally with a pre-filled message. */
export function whatsAppLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
