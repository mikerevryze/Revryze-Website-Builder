// Site-wide constants. Reference these everywhere instead of hardcoding.

/** Canonical public email, used site-wide. */
export const CONTACT_EMAIL = "mike@revryze.com";

/** Canonical public phone, used site-wide. */
export const CONTACT_PHONE = "704-915-0704";
export const CONTACT_PHONE_TEL = "tel:7049150704";

/**
 * Set to true ONLY if these brand names are cleared for public use on the
 * website: "Strong Pilates", "Beem Light Sauna". If false, those two results
 * are anonymized. "Drybar Ballantyne" and "Swet" are already used in the
 * sales deck; they stay named.
 */
export const CLIENT_NAMES_PUBLIC = false;

/** Swet result figure. The deck says 170+ in 60 days. */
export const SWET_MEMBERS = "170+";

/**
 * TODO: Replace with the real scheduling link (Calendly / GoHighLevel /
 * HubSpot) for the 30-minute discovery call. Until then, every
 * "Book a 30-min call" button routes to /apply as a temporary fallback.
 */
export const BOOKING_URL = "/apply";

/** True once BOOKING_URL points at a real external scheduler. */
export const BOOKING_URL_IS_EXTERNAL = BOOKING_URL.startsWith("http");
