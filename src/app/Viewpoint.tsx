"use client";

import { useEffect } from "react";

// The pointer's x is where the visitor stands in front of the façade: window reveals follow it (.win in home.module.css).
export default function Viewpoint() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const windows = document.querySelectorAll<HTMLElement>("[data-win]");
    const look = (e: PointerEvent) => {
      const x = (e.clientX / innerWidth).toFixed(3);
      windows.forEach((w) => w.style.setProperty("--vx", x));
    };
    addEventListener("pointermove", look, { passive: true });
    return () => removeEventListener("pointermove", look);
  }, []);
  return null;
}
