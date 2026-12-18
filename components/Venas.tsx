import styles from "./Venas.module.css";

/**
 * Venas — acento "Rojo Pulso".
 *
 * Líneas finas y orgánicas que nacen en un borde de la sección, se ramifican
 * como venas bajo la piel y se desvanecen antes de llegar al contenido.
 * Laten con suavidad (dos golpes y una pausa, ~60 ppm).
 *
 * Se genera con una semilla fija, así que el servidor y el navegador producen
 * exactamente el mismo SVG: sin errores de hidratación. No necesita JavaScript
 * en el cliente.
 */

type Props = {
  lado?: "izquierda" | "derecha";
  semilla?: number;
  /** Opacidad máxima, entre 0.25 y 0.45 */
  intensidad?: number;
  className?: string;
};

const W = 400;
const H = 1000;

/** Generador pseudoaleatorio determinista (mulberry32) */
function prng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Vena = { d: string; w: number };

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Genera las venas como si nacieran en el borde izquierdo (x = 0) */
function generarVenas(semilla: number): Vena[] {
  const rand = prng(semilla);
  const venas: Vena[] = [];

  const crecer = (x: number, y: number, angulo: number, ancho: number, nivel: number) => {
    let d = `M${r1(x)} ${r1(y)}`;
    const pasos = 9 + Math.floor(rand() * 4) - nivel * 2;
    for (let i = 0; i < pasos; i++) {
      // Se curva poco a poco, como un vaso bajo la piel
      angulo += (rand() - 0.5) * 0.45;
      // Siempre hacia dentro y sin giros bruscos: así las ramas no se cruzan
      angulo = Math.max(-0.85, Math.min(0.85, angulo));
      const largo = 20 + rand() * 16 - nivel * 3;
      const curva = (rand() - 0.5) * 0.5;
      const cx = x + Math.cos(angulo + curva) * largo * 0.55;
      const cy = y + Math.sin(angulo + curva) * largo * 0.55;
      x += Math.cos(angulo) * largo;
      y += Math.sin(angulo) * largo;
      d += ` Q${r1(cx)} ${r1(cy)} ${r1(x)} ${r1(y)}`;

      // Las ramas salen hacia fuera de la vena madre, en el mismo sentido que ella
      if (nivel < 2 && i > 1 && rand() < 0.22 - nivel * 0.08) {
        const sentido = y > H / 2 ? 1 : -1;
        crecer(x, y, angulo + sentido * (0.3 + rand() * 0.35), ancho * 0.6, nivel + 1);
      }
      if (x > W * 0.92 || y < -40 || y > H + 40) break;
    }
    venas.push({ d, w: r1(ancho * 100) / 100 });
  };

  const troncos = 3 + Math.floor(rand() * 2);
  for (let t = 0; t < troncos; t++) {
    const y = H * (0.12 + (0.76 * (t + 0.3 + rand() * 0.4)) / troncos);
    crecer(0, y, (rand() - 0.5) * 0.5, 1.5, 0);
  }
  return venas;
}

export default function Venas({
  lado = "izquierda",
  semilla = 7,
  intensidad = 0.35,
  className = "",
}: Props) {
  const venas = generarVenas(semilla);
  const id = `venas-${lado}-${semilla}`;
  const opacidad = Math.max(0.25, Math.min(0.45, intensidad));

  return (
    <div
      aria-hidden="true"
      className={`${styles.venas} ${lado === "derecha" ? styles.derecha : styles.izquierda} ${className}`}
      style={{ ["--venas-opacidad" as string]: opacidad }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className={styles.svg}
        focusable="false"
      >
        <defs>
          {/* Se desvanecen hacia el centro y en los extremos verticales */}
          <linearGradient id={`${id}-h`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="0.85" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-v`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.15" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.85" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`${id}-mv`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill={`url(#${id}-v)`} />
          </mask>
          <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill={`url(#${id}-h)`} mask={`url(#${id}-mv)`} />
          </mask>
        </defs>

        <g
          mask={`url(#${id}-m)`}
          transform={lado === "derecha" ? `translate(${W} 0) scale(-1 1)` : undefined}
        >
          {venas.map((v, i) => (
            <path
              key={i}
              d={v.d}
              fill="none"
              stroke="var(--rojo-pulso)"
              strokeWidth={v.w}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
