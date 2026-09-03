/**
 * Single booking destination for every CTA on the site.
 * Override with NEXT_PUBLIC_BOOKING_URL if the calendar link changes.
 */
export const BOOKING_PATH = "/book";

export const CALENDAR_URL = "https://calendar.app.google/RZfYAyQKTyByRsc19";

export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || CALENDAR_URL;

export const CONTACT_EMAIL = "admin@forscale.ai";

export function isExternalBookingUrl(url: string = BOOKING_URL): boolean {
  return /^https?:\/\//i.test(url);
}
