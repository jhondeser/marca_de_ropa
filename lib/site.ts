export const site = {
  name: "JHONDESER",
  // Lema principal (provisional). Cambia aquí y se actualiza en toda la web.
  tagline: "Memento vivere",
  taglineMeaning: "Recuerda vivir",
  claim: "Streetwear para almas en movimiento",
  description:
    "JHONDESER — streetwear gótico industrial. Prendas oscuras para almas en movimiento.",
  year: new Date().getFullYear(),
};

/**
 * Canales de pedido. Mientras estén vacíos, los botones de pedido
 * aparecen desactivados con un aviso.
 * - whatsapp: número con prefijo de país, sin "+" ni espacios (ej. "34612345678")
 * - instagram: usuario sin "@" (ej. "jhondeser")
 */
export const orderChannels = {
  whatsapp: "34661409658",
  instagram: "jhondeser",
};

export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/coleccion", label: "Colección" },
  { href: "/filosofia", label: "Filosofía" },
  { href: "/contacto", label: "Contacto" },
] as const;
