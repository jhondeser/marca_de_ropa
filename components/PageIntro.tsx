import Sparkle from "./Sparkle";

/** Cabecera común para las páginas interiores. */
export default function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-intro">
      <p className="eyebrow">
        <Sparkle size={12} /> {eyebrow}
      </p>
      <span className="rule" />
      <h1 className="display">{title}</h1>
      {children && <div className="lead">{children}</div>}
    </section>
  );
}
