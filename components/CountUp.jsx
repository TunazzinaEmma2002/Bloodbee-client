"use client";
import { useEffect, useRef, useState } from "react";

export default function CountUp({ to, dur = 1400, prefix = "", suffix = "" }) {
  const [v, setV] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (typeof to !== "number") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    const start = performance.now();
    const a = from.current;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      const val = Math.round(a + (to - a) * (1 - Math.pow(1 - p, 3)));
      setV(val);
      from.current = val;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, dur]);
  return <>{typeof to === "number" ? `${prefix}${v.toLocaleString()}${suffix}` : "…"}</>;
}
