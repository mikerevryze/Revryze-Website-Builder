// Site-wide constants. Reference these everywhere instead of hardcoding.

/** Canonical public email, used site-wide. */
export const CONTACT_EMAIL = "sales@revryze.com";

/** Canonical public phone, used site-wide. */
export const CONTACT_PHONE = "980-446-8699";
export const CONTACT_PHONE_TEL = "tel:9804468699";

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
 * Shows the "Survival simulator" tab on Launch Lab. Hidden for now: with its
 * current numbers no strategy can win, including Revryze. Rebalance it in
 * pages/LaunchLab.tsx (SimulatorTab), then set this to true to bring it back.
 */
export const SHOW_SIMULATOR: boolean = false;

/** Canonical scheduling link for every booking CTA. */
export const BOOKING_URL = "https://api.leadconnectorhq.com/widget/bookings/revryze-intro-call-w-craig";

/** True once BOOKING_URL points at a real external scheduler. */
export const BOOKING_URL_IS_EXTERNAL = BOOKING_URL.startsWith("http");
