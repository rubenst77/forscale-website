import Link from "next/link";

type Props = {
  href?: string;
  children?: React.ReactNode;
  className?: string;
};

export function MeetLink({ href = "/book", children = "Agendar reunião", className }: Props) {
  const classes = ["btn", "btn-meet", className].filter(Boolean).join(" ");
  return (
    <Link href={href} className={classes}>
      {children}
      <span className="meet-arrow" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}
