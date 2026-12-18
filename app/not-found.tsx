import Link from "next/link";
import PageIntro from "@/components/PageIntro";

export default function NotFound() {
  return (
    <div className="container">
      <PageIntro eyebrow="Error 404" title="Camino perdido">
        <p>Esta página no existe. Vuelve a la oscuridad conocida.</p>
      </PageIntro>
      <Link href="/" className="btn">Volver al inicio <span aria-hidden="true">→</span></Link>
    </div>
  );
}
