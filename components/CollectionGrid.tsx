"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { categories, type Category, type Product } from "@/lib/products";
import styles from "@/app/coleccion/coleccion.module.css";

export default function CollectionGrid({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Category | "todo">("todo");

  // Solo se muestran los filtros que tienen prendas
  const available = categories.filter(
    (c) => c.id === "todo" || products.some((p) => p.category === c.id)
  );
  const visible = filter === "todo" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filtrar por categoría">
        {available.map((c) => {
          const count =
            c.id === "todo" ? products.length : products.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              className={`${styles.filter} ${filter === c.id ? styles.filterActive : ""}`}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.label} <span>{count}</span>
            </button>
          );
        })}
      </div>

      <ul className={styles.grid}>
        {visible.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
