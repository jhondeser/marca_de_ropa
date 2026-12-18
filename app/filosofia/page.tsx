import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Sparkle from "@/components/Sparkle";
import Reveal from "@/components/Reveal";
import ScrollLight from "@/components/ScrollLight";
import Venas from "@/components/Venas";
import { accent, manifesto, philosophy, pillars } from "@/lib/brand";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Filosofía",
  description:
    "Catedral, sombra, vértigo y ritmo: las cuatro raíces de JHONDESER. Aceptar la oscuridad es lo que deja pasar la luz.",
};

export default function FilosofiaPage() {
  return (
    <>
      <ScrollLight />

      {/* ---------- APERTURA ---------- */}
      <section className={styles.opening}>
        <Image
          src="/brand/jhondeser-wordmark.png"
          alt=""
          width={785}
          height={503}
          priority
          className={styles.openingMark}
        />
        <div className={styles.openingText}>
          <p className="eyebrow">
            <Sparkle size={12} /> Manifiesto
          </p>
          <span className="rule" />
          <h1 className={`display ${styles.openingTitle}`}>
            Mirar la sombra
            <br />
            de frente
          </h1>
          <p className={styles.intro}>{philosophy.intro}</p>
          <p className={styles.thesis}>{manifesto.quote}</p>
        </div>
      </section>

      {/* ---------- CAPÍTULOS ---------- */}
      <div className={styles.chapters}>
        {pillars.map((p, i) => (
          <Reveal as="article" key={p.title} className={styles.chapter}>
            {/* Rojo Pulso: solo en la raíz que lo lleva (III. Vértigo) */}
            {i === accent.pillar && (
              <Venas lado="derecha" semilla={31} intensidad={0.38} className={styles.chapterVenas} />
            )}
            <header className={styles.chapterHead}>
              <span className={styles.numeral}>{p.numeral}</span>
              <h2 className={styles.chapterTitle}>{p.title}</h2>
            </header>
            <div className={styles.chapterBody}>
              {p.long.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <p className={styles.line}>
                <Sparkle size={14} /> {p.line}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* ---------- MEMENTO ---------- */}
      <Reveal as="section" className={styles.memento}>
        <div className={styles.mementoPair}>
          <div className={styles.mementoDark}>
            <p className={styles.latin}>{philosophy.mementoMori.latin}</p>
            <p className="caps">{philosophy.mementoMori.meaning}</p>
          </div>
          <span className={styles.mementoDivider} aria-hidden="true">
            <Sparkle size={20} />
          </span>
          <div className={styles.mementoLight}>
            <p className={styles.latin}>{philosophy.mementoVivere.latin}</p>
            <p className="caps">{philosophy.mementoVivere.meaning}</p>
          </div>
        </div>
        <p className={styles.mementoText}>{philosophy.mementoText}</p>
      </Reveal>

      {/* ---------- CIERRE ---------- */}
      <section className={styles.closing}>
        <h2 className={`display ${styles.closingTitle}`}>
          {manifesto.closing.line1}
          <br />
          <span>{manifesto.closing.line2}</span>
        </h2>
        <p className="caps">{manifesto.closingSub}</p>
        <div className={styles.actions}>
          <Link href="/coleccion" className="btn">
            Ver colección <span aria-hidden="true">→</span>
          </Link>
          <Link href="/contacto" className={styles.textLink}>
            Escríbenos <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
