"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Sparkle from "./Sparkle";
import OrderButtons from "./OrderButtons";
import { pillars } from "@/lib/brand";
import { formatPrice, statusLabel, type Product } from "@/lib/products";
import styles from "@/app/coleccion/coleccion.module.css";

export default function ProductDetail({ product }: { product: Product }) {
  const [colorId, setColorId] = useState(product.colors[0].id);
  const [size, setSize] = useState<string | null>(null);
  const [imageIndex, setImageIndex] = useState(0);

  // En modo Día, empieza mostrando la versión blanca si existe
  useEffect(() => {
    if (
      document.documentElement.dataset.theme === "light" &&
      product.colors.some((c) => c.id === "dia")
    ) {
      setColorId("dia");
    }
  }, [product.colors]);

  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
  const images = color.images;
  const image = images[Math.min(imageIndex, images.length - 1)];
  const pillar = pillars[product.pillar];
  const needsSize = product.status !== "proximamente";

  const chooseColor = (id: typeof colorId) => {
    setColorId(id);
    setImageIndex(0);
  };

  return (
    <article className={styles.detail}>
      {/* ---------- Galería ---------- */}
      <div className={styles.gallery}>
        <div className={styles.mainImage}>
          {image ? (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              priority
              quality={90}
              sizes="(max-width: 900px) 100vw, 55vw"
              className={styles.mainImg}
              style={{ objectPosition: image.position }}
            />
          ) : (
            <div className={styles.noImage}>
              <Sparkle size={26} />
              <span className="caps">Fotos próximamente</span>
            </div>
          )}
        </div>
        {images.length > 1 && (
          <div className={styles.thumbs}>
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                className={`${styles.thumb} ${i === imageIndex ? styles.thumbActive : ""}`}
                onClick={() => setImageIndex(i)}
                aria-label={`Ver imagen ${i + 1}`}
              >
                <Image src={img.src} alt="" fill sizes="96px" style={{ objectFit: "cover" }} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ---------- Información ---------- */}
      <div className={styles.info}>
        <Link href="/coleccion" className={styles.back}>
          <span aria-hidden="true">←</span> Colección
        </Link>

        <p className="eyebrow">
          <Sparkle size={12} /> Drop 01 · {statusLabel[product.status]}
          {product.limited ? ` · ${product.limited} unidades` : ""}
        </p>
        <h1 className={`display ${styles.title}`}>{product.name}</h1>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        <p className={styles.description}>{product.description}</p>

        {/* Color */}
        {product.colors.length > 1 && (
          <fieldset className={styles.option}>
            <legend className="caps">
              Color: <strong>{color.name}</strong>
            </legend>
            <div className={styles.colorList}>
              {product.colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`${styles.colorBtn} ${c.id === colorId ? styles.optionActive : ""}`}
                  onClick={() => chooseColor(c.id)}
                  aria-pressed={c.id === colorId}
                >
                  <span className={styles.colorDot} style={{ background: c.swatch }} />
                  {c.name}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {/* Talla */}
        {needsSize && (
          <fieldset className={styles.option}>
            <legend className="caps">
              Talla{size ? ": " : ""}
              {size && <strong>{size}</strong>}
            </legend>
            <div className={styles.sizeList}>
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`${styles.sizeBtn} ${s === size ? styles.optionActive : ""}`}
                  onClick={() => setSize(s)}
                  aria-pressed={s === size}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <OrderButtons
          order={{ product, color, size: size ?? undefined }}
          disabledReason={needsSize && !size ? "Elige una talla para continuar." : undefined}
        />

        {product.status === "reserva" && (
          <p className={styles.note}>
            Esta prenda está en reserva: no pagas nada ahora. Te escribimos para confirmar
            cuando empiece la producción.
          </p>
        )}

        {/* Raíz */}
        <Link href="/filosofia" className={styles.pillar}>
          <span className={styles.pillarNumeral}>{pillar.numeral}</span>
          <span>
            <span className="caps">Raíz · {pillar.title}</span>
            <span className={styles.pillarLine}>{pillar.line}</span>
          </span>
        </Link>

        {/* Detalles */}
        <details className={styles.accordion} open>
          <summary className="caps">Detalles</summary>
          <ul>
            {product.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </details>
        <details className={styles.accordion}>
          <summary className="caps">Envíos y pedidos</summary>
          <p>
            Pedidos por WhatsApp o Instagram. Te confirmamos disponibilidad, plazo y forma de
            pago en el chat. Envíos a toda España.
          </p>
        </details>
      </div>
    </article>
  );
}
