import { useEffect, useRef, useState } from "react";

const ease = (t) => 1 - Math.pow(1 - t, 3);
const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Animates an array of [x, y] points toward `target`.
 * A newly added point grows out of the previous last point; existing
 * points slide to their new positions. `target` must be memoised.
 */
export default function useTweenedPoints(target, duration = 900) {
  const [pts, setPts] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const prev = current.current;
    if (prev === target) return;
    if (!prev.length || !target.length || prefersReducedMotion()) {
      current.current = target;
      setPts(target);
      return;
    }
    const from = target.map((_, i) => prev[Math.min(i, prev.length - 1)]);
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const k = ease(t);
      const next = target.map((p, i) => [
        from[i][0] + (p[0] - from[i][0]) * k,
        from[i][1] + (p[1] - from[i][1]) * k,
      ]);
      current.current = next;
      setPts(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return pts;
}
