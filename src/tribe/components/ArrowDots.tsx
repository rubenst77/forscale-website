type ArrowDotsProps = {
  className?: string;
  direction?: "right" | "down";
};

export function ArrowDots({ className = "", direction = "right" }: ArrowDotsProps) {
  return (
    <svg
      viewBox="0 0 20 33"
      fill="none"
      aria-hidden="true"
      className={`${direction === "down" ? "rotate-90" : ""} ${className}`}
    >
      <circle cx="7.73047" cy="7.82837" r="2" fill="currentColor" className="opacity-0 transition-opacity duration-300 delay-0 group-hover:opacity-100" />
      <circle cx="7.73047" cy="25.9688" r="2" fill="currentColor" className="opacity-0 transition-opacity duration-300 delay-75 group-hover:opacity-100" />
      <circle cx="12.2695" cy="12.3635" r="2" fill="currentColor" className="opacity-0 transition-opacity duration-300 delay-150 group-hover:opacity-100" />
      <circle cx="12.2695" cy="21.4336" r="2" fill="currentColor" className="opacity-0 transition-opacity duration-300 delay-200 group-hover:opacity-100" />
      <circle cx="16.8047" cy="16.8987" r="2" fill="currentColor" className="opacity-0 transition-opacity duration-300 delay-300 group-hover:opacity-100" />
    </svg>
  );
}

export function ArrowDotsStatic({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 33" fill="none" aria-hidden="true" className={className}>
      <circle cx="7.73047" cy="7.82837" r="2" fill="currentColor" />
      <circle cx="7.73047" cy="25.9688" r="2" fill="currentColor" />
      <circle cx="12.2695" cy="12.3635" r="2" fill="currentColor" />
      <circle cx="12.2695" cy="21.4336" r="2" fill="currentColor" />
      <circle cx="16.8047" cy="16.8987" r="2" fill="currentColor" />
    </svg>
  );
}
