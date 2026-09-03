type TickProps = {
  size?: number;
  className?: string;
};

export function Tick({ size = 20, className }: TickProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
    >
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path
        d="M5.6 10.4l2.6 2.6 6.2-6.2"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
