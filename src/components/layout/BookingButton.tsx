import Link from "next/link";
import { BOOKING_URL, isExternalBookingUrl } from "@/config/booking";

type Variant = "book" | "outline" | "outline-light";

type Props = {
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  className?: string;
  href?: string;
};

export function BookingButton({
  children,
  variant = "book",
  size = "md",
  className,
  href = BOOKING_URL,
}: Props) {
  const classes = ["btn", `btn-${variant}`, size === "sm" ? "btn-sm" : "", className]
    .filter(Boolean)
    .join(" ");

  if (isExternalBookingUrl(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
