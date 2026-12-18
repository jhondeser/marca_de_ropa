import { orderChannels, site } from "./site";
import { formatPrice, type Product, type ProductColor } from "./products";

export type OrderRequest = {
  product: Product;
  color?: ProductColor;
  size?: string;
  url?: string;
};

/** Mensaje que se envía por WhatsApp o se copia para Instagram */
export function buildOrderMessage({ product, color, size, url }: OrderRequest) {
  const name = [product.name, color && product.colors.length > 1 ? color.name : null]
    .filter(Boolean)
    .join(" — ");

  if (product.status === "proximamente") {
    return `Hola ${site.name}, avísame cuando salga: ${name}.${url ? `\n${url}` : ""}`;
  }

  const verb = product.status === "reserva" ? "reservar" : "pedir";
  const lines = [
    `Hola ${site.name}, quiero ${verb}:`,
    `• ${name}`,
    size ? `• Talla ${size}` : null,
    `• ${formatPrice(product.price)}`,
    url ?? null,
  ];
  return lines.filter(Boolean).join("\n");
}

export const whatsappUrl = (message: string) =>
  orderChannels.whatsapp
    ? `https://wa.me/${orderChannels.whatsapp}?text=${encodeURIComponent(message)}`
    : null;

/** Instagram no permite rellenar el mensaje: se abre el chat y el texto se copia antes */
export const instagramUrl = () =>
  orderChannels.instagram ? `https://ig.me/m/${orderChannels.instagram}` : null;

/** Enlaces directos (sin mensaje) para contacto y pie de página */
export const contactLinks = {
  whatsapp: orderChannels.whatsapp ? `https://wa.me/${orderChannels.whatsapp}` : null,
  instagram: orderChannels.instagram
    ? `https://instagram.com/${orderChannels.instagram}`
    : null,
  /** "34661409658" → "+34 661 409 658" */
  whatsappLabel: orderChannels.whatsapp
    ? `+${orderChannels.whatsapp.slice(0, 2)} ${orderChannels.whatsapp
        .slice(2)
        .replace(/(\d{3})(?=\d)/g, "$1 ")}`
    : "",
  instagramLabel: orderChannels.instagram ? `@${orderChannels.instagram}` : "",
};
