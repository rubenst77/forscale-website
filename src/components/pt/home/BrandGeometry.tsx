const layers = [
  {
    fill: "#D8583C",
    d: "M18 0H674a18 18 0 0 1 18 18v631a18 18 0 0 1-18 18H595a18 18 0 0 1-18-18V129a18 18 0 0 0-18-18H18A18 18 0 0 1 0 93V18A18 18 0 0 1 18 0Z",
  },
  {
    fill: "#EC7150",
    d: "M18 155h498a18 18 0 0 1 18 18v474a18 18 0 0 1-18 18h-79a18 18 0 0 1-18-18V281a18 18 0 0 0-18-18H18a18 18 0 0 1-18-18v-72a18 18 0 0 1 18-18Z",
  },
  {
    fill: "#EF8565",
    d: "M18 302h343a18 18 0 0 1 18 18v327a18 18 0 0 1-18 18h-79a18 18 0 0 1-18-18V423a18 18 0 0 0-18-18H18a18 18 0 0 1-18-18v-67a18 18 0 0 1 18-18Z",
  },
  {
    fill: "#F5A38D",
    d: "M0 443h226a18 18 0 0 1 18 18v188a18 18 0 0 1-18 18H18a18 18 0 0 1-18-18V461a18 18 0 0 1 18-18Z",
  },
] as const;

export function BrandGeometry({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      {layers.map((layer, index) => (
        <svg key={layer.fill} className="brand-layer" data-layer={index} viewBox="0 0 692 667">
          {index === 3 ? (
            <rect x="0" y="443" width="226" height="224" rx="18" fill={layer.fill} />
          ) : (
            <path fill={layer.fill} d={layer.d} />
          )}
        </svg>
      ))}
    </div>
  );
}
