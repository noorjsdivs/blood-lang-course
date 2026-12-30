import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** True if the person asked their computer for less movement. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const media = matchMedia(QUERY);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => matchMedia(QUERY).matches,
    () => true,
  );
}

/** Counts from the old number to the new one. It always ends on exactly `target`. */
export function useCountUp(target: number, milliseconds = 700): number {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(target);
  const shownNow = useRef(target);

  useEffect(() => {
    const from = shownNow.current;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const progress = reduced ? 1 : Math.min(1, Math.max(0, (now - start) / milliseconds));
      const eased = 1 - (1 - progress) ** 3;
      shownNow.current = progress === 1 ? target : Math.round(from + (target - from) * eased);
      setShown(shownNow.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, milliseconds, reduced]);

  return shown;
}
