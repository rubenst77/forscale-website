import Link from "next/link";

type Props = {
  href?: string;
  children?: React.ReactNode;
  className?: string;
  inverse?: boolean;
  label?: string;
};

export function MeetLink({ href = "/book", children = "Agendar reunião", className, inverse, label }: Props) {
  const classes = ["btn", "btn-meet", inverse && "btn-inverse", className].filter(Boolean).join(" ");
  return (
    <Link href={href} className={classes} aria-label={label}>
      {children}
      <span className="meet-arrow" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}
