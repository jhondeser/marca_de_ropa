"use client";

import { useEffect } from "react";

/**
 * Expone el progreso de scroll de la página (0 → 1) como la variable CSS
 * --scroll en <html>. Filosofía la usa para pasar de la sombra a la luz.
 */
export default function ScrollLight() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty("--scroll", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      root.style.removeProperty("--scroll");
    };
  }, []);

  return <div className="scroll-light" aria-hidden="true" />;
}
