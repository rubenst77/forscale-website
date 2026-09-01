/**
 * Single booking destination for every CTA on the site.
 * Set NEXT_PUBLIC_BOOKING_URL to a Google Appointment Schedule / Cal.com /
 * Calendly URL to send visitors there directly. Unset, it stays on /book.
 */
export const BOOKING_PATH = "/book";

export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || BOOKING_PATH;

export const CONTACT_EMAIL = "contact@forscale.ai";

export function isExternalBookingUrl(url: string = BOOKING_URL): boolean {
  return /^https?:\/\//i.test(url);
}
