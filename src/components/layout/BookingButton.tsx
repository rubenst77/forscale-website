import Link from "next/link";
import { BOOKING_URL, isExternalBookingUrl } from "@/config/booking";

type Variant = "book" | "outline" | "outline-light";

type Props = {
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  className?: string;
};

export function BookingButton({
  children,
  variant = "book",
  size = "md",
  className,
}: Props) {
  const classes = ["btn", `btn-${variant}`, size === "sm" ? "btn-sm" : "", className]
    .filter(Boolean)
    .join(" ");

  if (isExternalBookingUrl(BOOKING_URL)) {
    return (
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={BOOKING_URL} className={classes}>
      {children}
    </Link>
  );
}
