"use client";

import { useState } from "react";
import { buildOrderMessage, instagramUrl, whatsappUrl, type OrderRequest } from "@/lib/order";
import styles from "@/app/coleccion/coleccion.module.css";

export default function OrderButtons({
  order,
  disabledReason,
}: {
  order: OrderRequest;
  /** Si hay motivo (p. ej. falta la talla), los botones se bloquean y se muestra */
  disabledReason?: string;
}) {
  const [notice, setNotice] = useState<string | null>(null);
  const wa = whatsappUrl("x");
  const ig = instagramUrl();
  const blocked = Boolean(disabledReason);

  const currentMessage = () =>
    buildOrderMessage({ ...order, url: typeof window !== "undefined" ? window.location.href : undefined });

  const onWhatsApp = () => {
    const url = whatsappUrl(currentMessage());
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  const onInstagram = async () => {
    const url = instagramUrl();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(currentMessage());
      setNotice("Mensaje copiado. Pégalo en el chat de Instagram.");
    } catch {
      setNotice("Abre el chat y dinos prenda, color y talla.");
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const isNotify = order.product.status === "proximamente";
  const verb = isNotify ? "Avísame" : order.product.status === "reserva" ? "Reservar" : "Pedir";

  return (
    <div className={styles.order}>
      <div className={styles.orderButtons}>
        <button
          type="button"
          className={`btn ${styles.orderPrimary}`}
          onClick={onWhatsApp}
          disabled={blocked || !wa}
        >
          {verb} por WhatsApp
          <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="btn" onClick={onInstagram} disabled={blocked || !ig}>
          {verb} por Instagram
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {disabledReason && <p className={styles.orderHint}>{disabledReason}</p>}
      {notice && !disabledReason && (
        <p className={styles.orderHint} role="status">
          {notice}
        </p>
      )}
      {process.env.NODE_ENV !== "production" && (!wa || !ig) && (
        <p className={styles.orderWarning}>
          Falta configurar {[!wa && "el número de WhatsApp", !ig && "el usuario de Instagram"]
            .filter(Boolean)
            .join(" y ")}{" "}
          en <code>lib/site.ts</code>.
        </p>
      )}
    </div>
  );
}
