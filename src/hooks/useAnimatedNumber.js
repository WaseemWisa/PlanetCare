import { useEffect, useRef, useState } from "react";

const ease = (t) => 1 - Math.pow(1 - t, 3); // easeOutCubic
const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Smoothly tweens a number from its current value to `target`. */
export default function useAnimatedNumber(target, duration = 900) {
  const [value, setValue] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    if (!Number.isFinite(target) || current.current === target) return;
    if (prefersReducedMotion()) {
      current.current = target;
      setValue(target);
      return;
    }
    const from = current.current;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const v = from + (target - from) * ease(t);
      current.current = v;
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}
