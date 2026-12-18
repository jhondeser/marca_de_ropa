"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { instagramUrl, whatsappUrl } from "@/lib/order";
import styles from "@/app/contacto/contacto.module.css";

const reasons = [
  { id: "pedido", label: "Pedido o reserva" },
  { id: "colaboracion", label: "Colaboración" },
  { id: "prensa", label: "Prensa" },
  { id: "otro", label: "Otro" },
] as const;

type Reason = (typeof reasons)[number]["id"];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [reason, setReason] = useState<Reason>("pedido");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const compose = () => {
    const label = reasons.find((r) => r.id === reason)?.label;
    return [`Hola ${site.name}, soy ${name.trim()}.`, `Motivo: ${label}`, "", message.trim()].join(
      "\n"
    );
  };

  const validate = () => {
    if (!name.trim()) return "Dinos cómo te llamas.";
    if (message.trim().length < 5) return "Escribe tu mensaje.";
    return null;
  };

  const send = async (channel: "whatsapp" | "instagram") => {
    const problem = validate();
    setError(problem);
    setNotice(null);
    if (problem) return;

    if (channel === "whatsapp") {
      const url = whatsappUrl(compose());
      if (url) window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    const url = instagramUrl();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(compose());
      setNotice("Mensaje copiado. Pégalo en el chat de Instagram.");
    } catch {
      setNotice("Abre el chat y pega o escribe tu mensaje.");
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        send("whatsapp");
      }}
    >
      <label className={styles.field}>
        <span className="caps">Nombre</span>
        <input
          type="text"
          name="name"
          autoComplete="given-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Cómo te llamas"
        />
      </label>

      <fieldset className={styles.field}>
        <legend className="caps">Motivo</legend>
        <div className={styles.reasons}>
          {reasons.map((r) => (
            <label
              key={r.id}
              className={`${styles.reason} ${reason === r.id ? styles.reasonActive : ""}`}
            >
              <input
                type="radio"
                name="reason"
                value={r.id}
                checked={reason === r.id}
                onChange={() => setReason(r.id)}
              />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className={styles.field}>
        <span className="caps">Mensaje</span>
        <textarea
          name="message"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            reason === "pedido"
              ? "Prenda, color y talla que te interesa"
              : "Cuéntanos"
          }
        />
      </label>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className={styles.notice} role="status">
          {notice}
        </p>
      )}

      <div className={styles.actions}>
        <button type="submit" className={`btn ${styles.primary}`}>
          Enviar por WhatsApp <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="btn" onClick={() => send("instagram")}>
          Enviar por Instagram <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className={styles.small}>
        El mensaje se abre en tu WhatsApp o Instagram: no guardamos nada en esta web.
      </p>
    </form>
  );
}
