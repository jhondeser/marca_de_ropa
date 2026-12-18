import type { Metadata } from "next";
import Sparkle from "@/components/Sparkle";
import ContactForm from "@/components/ContactForm";
import { CameraIcon, ChatIcon } from "@/components/Icons";
import { contactLinks } from "@/lib/order";
import styles from "./contacto.module.css";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escribe a JHONDESER por WhatsApp o Instagram: pedidos, reservas y colaboraciones.",
};

export default function ContactoPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className="eyebrow">
          <Sparkle size={12} /> Escríbenos
        </p>
        <span className="rule" />
        <h1 className={`display ${styles.heading}`}>Contacto</h1>
        <p className={styles.lead}>
          Una talla, una reserva, una colaboración o simplemente ganas de hablar de skate, música
          o catedrales. Pierde el miedo y escribe.
        </p>
      </header>

      <div className={styles.layout}>
        {/* Canales directos */}
        <div className={styles.channels}>
          {contactLinks.whatsapp && (
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channel}
            >
              <ChatIcon size={26} className={styles.channelIcon} />
              <span>
                <span className="caps">WhatsApp</span>
                <span className={styles.channelValue}>{contactLinks.whatsappLabel}</span>
                <span className={styles.channelNote}>Pedidos, reservas y dudas</span>
              </span>
              <span className={styles.arrow} aria-hidden="true">
                ↗
              </span>
            </a>
          )}
          {contactLinks.instagram && (
            <a
              href={contactLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channel}
            >
              <CameraIcon size={26} className={styles.channelIcon} />
              <span>
                <span className="caps">Instagram</span>
                <span className={styles.channelValue}>{contactLinks.instagramLabel}</span>
                <span className={styles.channelNote}>Drops, novedades y mensajes</span>
              </span>
              <span className={styles.arrow} aria-hidden="true">
                ↗
              </span>
            </a>
          )}
        </div>

        {/* Formulario */}
        <section className={styles.formWrap} aria-labelledby="form-title">
          <h2 id="form-title" className={styles.formTitle}>
            Déjanos un mensaje
          </h2>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
