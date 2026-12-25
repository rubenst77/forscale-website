export const SITE_URL = "https://forscale.ai";
export const XLEAD_URL = "https://xlead.app";
export const CONTACT_EMAIL = "admin@forscale.ai";

/** Google Calendar page for the free 30 minute meeting. Only linked from the contact page. */
export const CALENDAR_URL = "https://calendar.app.google/RZfYAyQKTyByRsc19";

/** Google may read forscale.ai, and never the Vercel previews. */
export const SITE_INDEXABLE = process.env.VERCEL_ENV === "production";
