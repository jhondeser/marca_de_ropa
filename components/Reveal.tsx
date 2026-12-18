"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Añade la clase "is-visible" cuando el bloque entra en pantalla.
 * Los estilos de cada página deciden qué hacer con ella.
 * `delay` (ms) escalona varios bloques que aparecen a la vez; también se
 * expone como la variable CSS --delay para animaciones internas.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  children,
}: {
  as?: "div" | "section" | "article" | "li" | "header";
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = delay
    ? ({ transitionDelay: `${delay}ms`, "--delay": `${delay}ms` } as React.CSSProperties)
    : undefined;

  return (
    // @ts-expect-error: ref genérico para varias etiquetas
    <Tag ref={ref} style={style} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </Tag>
  );
}
