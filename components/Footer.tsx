import Link from "next/link";
import { site } from "@/lib/site";
import { contactLinks } from "@/lib/order";
import { CameraIcon, ChatIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        {site.name} © {site.year}
        <br />
        Todos los derechos reservados
      </p>
      <div className="footer-social">
        {contactLinks.instagram && (
          <a href={contactLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${contactLinks.instagramLabel}`}>
            <CameraIcon size={18} />
          </a>
        )}
        {contactLinks.whatsapp && (
          <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <ChatIcon size={18} />
          </a>
        )}
        <Link href="/contacto" className="footer-link">
          Contacto
        </Link>
      </div>
    </footer>
  );
}
