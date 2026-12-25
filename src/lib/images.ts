/** Every card and cover also exists in 800 pixels, as name-small.webp, for phones. */
export function smallImage(src: string, width: number) {
  return `${src.replace(/\.webp$/, "-small.webp")} 800w, ${src} ${width}w`;
}
