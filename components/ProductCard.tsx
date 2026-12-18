import Image from "next/image";
import Link from "next/link";
import Sparkle from "./Sparkle";
import { formatPrice, statusLabel, type Product } from "@/lib/products";
import styles from "./ProductCard.module.css";

/**
 * Tarjeta de producto. Si la prenda tiene versión Noche y Día,
 * muestra la que corresponde al tema activo (por CSS, sin parpadeo).
 */
export default function ProductCard({ product }: { product: Product }) {
  const noche = product.colors.find((c) => c.id === "noche")?.images ?? [];
  const dia = product.colors.find((c) => c.id === "dia")?.images ?? [];
  // Cada modo enseña su color; si solo hay uno, se usa en ambos
  const layers = [
    { key: "dark", images: noche.length ? noche : dia, className: dia.length ? styles.onlyDark : "" },
    ...(dia.length && noche.length ? [{ key: "light", images: dia, className: styles.onlyLight }] : []),
  ].filter((l) => l.images.length > 0);

  return (
    <Link href={`/coleccion/${product.slug}`} className={styles.card}>
      <div className={styles.media}>
        {layers.length ? (
          layers.map((layer) => (
            <div key={layer.key} className={`${styles.layer} ${layer.className}`}>
              <Image
                src={layer.images[0].src}
                alt={layer.images[0].alt}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className={`${styles.image} ${layer.images[1] ? styles.main : ""}`}
                style={{ objectPosition: layer.images[0].position }}
              />
              {/* Segunda foto (frente) al pasar el ratón */}
              {layer.images[1] && (
                <Image
                  src={layer.images[1].src}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  className={`${styles.image} ${styles.hover}`}
                  style={{ objectPosition: layer.images[1].position }}
                />
              )}
            </div>
          ))
        ) : (
          <div className={styles.placeholder}>
            <Sparkle size={22} />
            <span className="caps">Próximamente</span>
          </div>
        )}

        <span className={styles.badge}>
          {statusLabel[product.status]}
          {product.limited ? ` · ${product.limited} uds.` : ""}
        </span>
      </div>

      <div className={styles.info}>
        <div>
          <h3 className={styles.name}>{product.name}</h3>
          {product.colors.length > 1 && (
            <div className={styles.swatches} aria-label="Colores disponibles">
              {product.colors.map((c) => (
                <span
                  key={c.id}
                  className={styles.swatch}
                  style={{ background: c.swatch }}
                  title={c.name}
                />
              ))}
              <span className={styles.colorNames}>
                {product.colors.map((c) => c.name).join(" / ")}
              </span>
            </div>
          )}
        </div>
        <span className={styles.price}>{formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}
