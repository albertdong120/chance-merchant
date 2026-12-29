"use client";

import { useEffect, useState } from "react";

/**
 * Counts a number up from 0 (ease-out, ~1.1s) once `start` is true. Shows the final value straight
 * away under prefers-reduced-motion and before hydration, so it never renders a wrong number.
 */
export default function CountUp({ to, decimals = 0, start = true }: { to: number; decimals?: number; start?: boolean }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!start || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      setN(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, start]);
  return <>{n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>;
}
