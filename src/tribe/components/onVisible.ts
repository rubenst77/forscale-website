/**
 * Runs an animation loop only while the element is on screen and the tab is visible.
 * Off screen it costs nothing. `draw` receives a clock that stops while paused.
 */
export function runWhileVisible(element: Element, draw: (time: number) => void, margin = "120px") {
  let frame = 0;
  let onScreen = false;
  let offset = 0;
  let pausedAt = performance.now();

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    draw(now - offset);
  };
  const sync = () => {
    const run = onScreen && !document.hidden;
    if (run && !frame) {
      offset += performance.now() - pausedAt;
      frame = requestAnimationFrame(loop);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      pausedAt = performance.now();
    }
  };
  const observer = new IntersectionObserver(
    (entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      sync();
    },
    { rootMargin: margin },
  );
  observer.observe(element);
  document.addEventListener("visibilitychange", sync);

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
  };
}
