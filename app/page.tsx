import Image from "next/image";
import Link from "next/link";
import Sparkle from "@/components/Sparkle";
import { site } from "@/lib/site";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Venas from "@/components/Venas";
import Reveal from "@/components/Reveal";
import { manifesto, pillars } from "@/lib/brand";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          {/* Noche y Día: se cruzan con un fundido al cambiar de tema */}
          <Image
            src="/images/hoodie-noche.jpg"
            alt="Sudadera negra JHONDESER con el logotipo gótico en la espalda"
            fill
            priority
            quality={90}
            sizes="(max-width: 900px) 100vw, 66vw"
            className={`${styles.heroImage} ${styles.heroDark}`}
          />
          <Image
            src="/images/hoodie-dia.jpg"
            alt="Sudadera blanca JHONDESER con el logotipo gótico negro en la espalda"
            fill
            priority
            quality={90}
            sizes="(max-width: 900px) 100vw, 66vw"
            className={`${styles.heroImage} ${styles.heroLight}`}
          />
        </div>

        <div className={styles.heroContent}>
          <Image
            src="/brand/jhondeser-badge.png"
            alt={site.name}
            width={900}
            height={486}
            priority
            className={styles.badge}
          />

          <span className="rule" />

          <h1 className={`display ${styles.heroTitle}`}>
            {site.tagline.split(" ").map((word, i) => (
              <span key={i} className={styles.heroWord}>
                {word}
              </span>
            ))}
          </h1>

          <p className={`caps ${styles.claim}`}>
            {site.taglineMeaning}
            <br />
            {site.claim}
          </p>

          <Sparkle size={20} className={styles.sparkle} />

          <Link href="/coleccion" className="btn">
            Ver colección <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.scrollHint} aria-hidden="true">
          <span />
        </div>
      </section>

      {/* ---------- MANIFIESTO ---------- */}
      <section className={styles.manifesto}>
        <Reveal className={styles.manifestoMarkWrap}>
          <Image
            src="/brand/jhondeser-wordmark.png"
            alt=""
            width={785}
            height={503}
            className={styles.manifestoMark}
          />
        </Reveal>
        <Reveal className={styles.manifestoText}>
          <p className="eyebrow">
            <Sparkle size={12} /> Manifiesto
          </p>
          <p className={styles.quote}>{manifesto.quote}</p>
          <Link href="/filosofia" className={styles.textLink}>
            Leer la filosofía <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>

      {/* ---------- TRES RAÍCES ---------- */}
      <section className={styles.pillars}>
        <Reveal>
          <p className="eyebrow">
            <Sparkle size={12} /> Nuestras raíces
          </p>
        </Reveal>
        <ol className={styles.pillarList}>
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 140} className={styles.pillar}>
              <span className={styles.numeral}>{p.numeral}</span>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarText}>{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ---------- DROP 01 ---------- */}
      <section className={styles.drop}>
        <Reveal as="header" className={styles.dropHeader}>
          <div>
            <p className="eyebrow">
              <Sparkle size={12} /> Drop 01
            </p>
            <h2 className={`display ${styles.dropTitle}`}>Primeras piezas</h2>
          </div>
          <Link href="/coleccion" className={styles.textLink}>
            Toda la colección <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        <ul className={styles.grid}>
          {products.slice(0, 3).map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 140}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ---------- CIERRE ---------- */}
      <section className={styles.closing}>
        <Venas lado="derecha" semilla={7} intensidad={0.4} />
        <Reveal>
          <Sparkle size={22} className={styles.closingSparkle} />
        </Reveal>
        <Reveal delay={150}>
          <h2 className={`display ${styles.closingTitle}`}>
            {manifesto.closing.line1}
            <br />
            <span>{manifesto.closing.line2}</span>
          </h2>
        </Reveal>
        <Reveal delay={450}>
          <p className="caps">{manifesto.closingSub}</p>
        </Reveal>
        <Reveal delay={600}>
          <Link href="/coleccion" className="btn">
            Ver colección <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
