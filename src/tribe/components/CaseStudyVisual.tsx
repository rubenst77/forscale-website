export function CaseStudyVisual({ slug }: { slug: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 hidden lg:block" style={{ height: 954 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/media/case-visuals/${slug}.svg`} alt="" className="h-full w-full object-cover object-right" />
    </div>
  );
}
