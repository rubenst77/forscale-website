import Link from "next/link";
import { ArrowDots } from "@/tribe/components/ArrowDots";

type Variant = "dark" | "light" | "outline" | "outline-light";

const VARIANT: Record<Variant, string> = {
  dark: "text-background-secondary before:bg-foreground-primary hover:text-[var(--btn-fg)] hover:before:bg-[var(--btn-brand)]",
  light:
    "text-foreground-primary before:bg-background-primary hover:text-[var(--btn-fg)] hover:before:bg-[var(--btn-brand)]",
  outline:
    "text-foreground-primary before:border before:border-foreground-primary/20 hover:text-[var(--btn-brand)] hover:before:border-[var(--btn-brand)]",
  "outline-light":
    "text-brand-light before:border before:border-brand-light hover:text-[var(--btn-brand)] hover:before:border-[var(--btn-brand)]",
};

type TribeButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
};

export function TribeButton({
  href,
  children,
  variant = "dark",
  className = "",
  onClick,
}: TribeButtonProps) {
  const external = href.startsWith("http");
  const classes = `group cursor-pointer relative isolate font-caption px-6 py-2.5 uppercase rounded-md text-sm tracking-wider transition-[padding-right,color] duration-[450ms] ease-[cubic-bezier(0.625,0.05,0,1)] hover:pr-[26px] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-md before:transition-[inset,background-color,border-color] before:duration-[450ms] before:ease-[cubic-bezier(0.625,0.05,0,1)] hover:before:-inset-1 active:before:-inset-0.5 active:before:duration-150 active:before:ease-out ${VARIANT[variant]} ${className}`;

  const inner = (
    <>
      <span className="select-none inline-block transition-transform duration-[450ms] ease-[cubic-bezier(0.625,0.05,0,1)]">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="inline-block w-0 align-middle transition-[width] duration-[450ms] ease-[cubic-bezier(0.625,0.05,0,1)] group-hover:w-[calc(1em-2px)]"
      />
      <ArrowDots className="pointer-events-none absolute right-3 top-1/2 h-[1.65em] w-auto -translate-y-1/2 text-current" />
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        style={{ "--btn-brand": "#65D9EE", "--btn-fg": "#06141B" } as React.CSSProperties}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      style={{ "--btn-brand": "#65D9EE", "--btn-fg": "#06141B" } as React.CSSProperties}
      onClick={onClick}
    >
      {inner}
    </Link>
  );
}
