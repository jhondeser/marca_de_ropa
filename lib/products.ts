// Catálogo. Hoy los datos viven aquí; al pasar a Stripe solo cambiará
// de dónde salen, no la forma que tienen.
//
// ⚠️ Precios, materiales, tallas y medidas son DATOS DE EJEMPLO.
// Sustitúyelos por los reales antes de publicar.

export type Category = "sudaderas" | "chaquetas" | "camisetas" | "pantalones";

/** reserva: se puede pedir antes de fabricar · disponible: hay stock · proximamente: solo "Avísame" */
export type ProductStatus = "reserva" | "disponible" | "proximamente";

export type ProductColor = {
  id: "noche" | "dia";
  name: string;
  /** Color de la muestra */
  swatch: string;
  images: { src: string; alt: string; position?: string }[];
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number;
  status: ProductStatus;
  /** Índice de la raíz en lib/brand.ts (0 Catedral, 1 Sombra, 2 Vértigo, 3 Ritmo) */
  pillar: number;
  description: string;
  details: string[];
  sizes: string[];
  /** Unidades de la edición, si es limitada */
  limited?: number;
  colors: ProductColor[];
};

export const categories: { id: Category | "todo"; label: string }[] = [
  { id: "todo", label: "Todo" },
  { id: "sudaderas", label: "Sudaderas" },
  { id: "chaquetas", label: "Chaquetas" },
  { id: "camisetas", label: "Camisetas" },
  { id: "pantalones", label: "Pantalones" },
];

export const statusLabel: Record<ProductStatus, string> = {
  reserva: "Reserva",
  disponible: "Disponible",
  proximamente: "Próximamente",
};

export const products: Product[] = [
  {
    slug: "hoodie-espinas",
    name: "Hoodie Espinas",
    category: "sudaderas",
    price: 69,
    status: "reserva",
    pillar: 0,
    limited: 50,
    description:
      "La pieza que abre el Drop 01. El logo de espinas a toda la espalda, como un rosetón tallado en piedra. En negro para la noche, en blanco para el día.",
    details: [
      "Algodón 100 % · 400 g/m²",
      "Corte oversize, hombro caído",
      "Estampado en serigrafía a toda la espalda",
      "Lavar del revés en frío",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      {
        id: "noche",
        name: "Noche",
        swatch: "#111111",
        images: [
          {
            src: "/images/hoodie-noche.jpg",
            alt: "Hoodie Espinas negra, vista de espalda con el logo JHONDESER",
            position: "50% center",
          },
        ],
      },
      {
        id: "dia",
        name: "Día",
        swatch: "#f1f0ed",
        images: [
          {
            src: "/images/hoodie-dia.jpg",
            alt: "Hoodie Espinas blanca, vista de espalda con el logo JHONDESER en negro",
            position: "52% center",
          },
        ],
      },
    ],
  },
  {
    slug: "chaqueton-pulso",
    name: "Chaquetón Pulso",
    category: "chaquetas",
    price: 89,
    status: "reserva",
    pillar: 2,
    limited: 30,
    description:
      "Chaqueta deportiva con paneles rojos que recorren el cuerpo como el pulso. En el pecho, el escudo de espinas y Memento vivere: solo hay una vida, es esta.",
    details: [
      "Nylon ligero cortavientos con forro de malla",
      "Cuello alto y cremallera con tirador de destello",
      "Escudo y lema bordados en el pecho, logo de espinas en la espalda",
      "Puños y bajo elásticos",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      {
        id: "noche",
        name: "Noche",
        swatch: "#111111",
        images: [
          { src: "/images/chaqueton-noche-espalda.jpg", alt: "Chaquetón Pulso negro y rojo, espalda con el logo JHONDESER" },
          { src: "/images/chaqueton-noche-frente.jpg", alt: "Chaquetón Pulso negro y rojo, frente con escudo y Memento vivere" },
        ],
      },
      {
        id: "dia",
        name: "Día",
        swatch: "#f1f0ed",
        images: [
          { src: "/images/chaqueton-dia-espalda.jpg", alt: "Chaquetón Pulso blanco y rojo, espalda con el logo JHONDESER en negro" },
          { src: "/images/chaqueton-dia-frente.jpg", alt: "Chaquetón Pulso blanco y rojo, frente con escudo y Memento vivere" },
        ],
      },
    ],
  },
  {
    slug: "chaqueta-sombra",
    name: "Chaqueta Sombra",
    category: "chaquetas",
    price: 119,
    status: "reserva",
    pillar: 1,
    limited: 30,
    description:
      "Una capa para meterte dentro y seguir. Capucha forrada de borrego, cordones de ajuste y bolsillos estancos: hecha para la nieve, la calle y la noche.",
    details: [
      "Tejido técnico resistente al agua y al viento",
      "Capucha ajustable con forro de borrego",
      "Bolsillos con cremallera estanca y tapeta frontal",
      "Bajo y puños ajustables con cordón y velcro",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      {
        id: "noche",
        name: "Noche",
        swatch: "#111111",
        images: [
          { src: "/images/chaqueta-noche-espalda.jpg", alt: "Chaqueta Sombra negra con capucha, espalda con el logo JHONDESER" },
          { src: "/images/chaqueta-noche-frente.jpg", alt: "Chaqueta Sombra negra con capucha, frente" },
        ],
      },
      {
        id: "dia",
        name: "Día",
        swatch: "#f1f0ed",
        images: [
          { src: "/images/chaqueta-dia-espalda.jpg", alt: "Chaqueta Sombra blanca con capucha, espalda con el logo JHONDESER en negro" },
          { src: "/images/chaqueta-dia-frente.jpg", alt: "Chaqueta Sombra blanca con capucha, frente" },
        ],
      },
    ],
  },
  {
    slug: "tee-memento-vivere",
    name: "Tee Memento Vivere",
    category: "camisetas",
    price: 35,
    status: "proximamente",
    pillar: 1,
    description:
      "Recuerda vivir, escrito donde lo veas cada día. Camiseta pesada de corte amplio.",
    details: ["Algodón 100 % · 240 g/m²", "Corte boxy", "Estampado delantero y trasero"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { id: "noche", name: "Noche", swatch: "#111111", images: [] },
      { id: "dia", name: "Día", swatch: "#f1f0ed", images: [] },
    ],
  },
  {
    slug: "cargo-concreto",
    name: "Cargo Concreto",
    category: "pantalones",
    price: 79,
    status: "proximamente",
    pillar: 2,
    description:
      "Hecho para caer y levantarse. Tela resistente y corte amplio para moverte en la tabla, en la nieve o sobre la cinta.",
    details: ["Sarga de algodón resistente", "Corte amplio, rodilla reforzada", "Seis bolsillos"],
    sizes: ["28", "30", "32", "34", "36"],
    colors: [{ id: "noche", name: "Noche", swatch: "#111111", images: [] }],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value);
