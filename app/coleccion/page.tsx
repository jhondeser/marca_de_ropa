import type { Metadata } from "next";
import Sparkle from "@/components/Sparkle";
import CollectionGrid from "@/components/CollectionGrid";
import { products } from "@/lib/products";
import styles from "./coleccion.module.css";

export const metadata: Metadata = {
  title: "Colección",
  description: "Drop 01 de JHONDESER: streetwear gótico industrial. Reserva tu prenda.",
};

export default function ColeccionPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className="eyebrow">
            <Sparkle size={12} /> Drop 01
          </p>
          <span className="rule" />
          <h1 className={`display ${styles.heading}`}>Colección</h1>
        </div>
        <p className={styles.intro}>
          Primeras piezas. Ediciones cortas, pensadas para durar. Reserva la tuya por WhatsApp o
          Instagram: no pagas nada hasta que empiece la producción.
        </p>
      </header>

      <CollectionGrid products={products} />
    </div>
  );
}
