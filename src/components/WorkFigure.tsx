import { IMAGES } from "@/content/work/images";
import type { WorkExample, WorkImage } from "@/content/work/types";

export function WorkFigure({ figure }: { figure: WorkImage | WorkExample }) {
  if ("image" in figure) {
    const size = IMAGES[figure.image];
    return (
      <figure className="work-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/work/${figure.image}.webp`} alt={figure.alt} width={size.width} height={size.height} loading="lazy" decoding="async" />
        <figcaption>{figure.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="work-figure">
      <div className="work-example">
        <div>
          <p className="work-example-label">{figure.input.label}</p>
          {figure.input.lines.map((line) => (
            <p key={line} className="work-example-line">
              {line}
            </p>
          ))}
        </div>
        <div>
          <p className="work-example-label">{figure.output.label}</p>
          <dl>
            {figure.output.rows.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <figcaption>{figure.caption}</figcaption>
    </figure>
  );
}
