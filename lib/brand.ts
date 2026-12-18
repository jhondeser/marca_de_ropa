// Identidad de marca: textos reutilizables en Inicio y Filosofía.

export const manifesto = {
  quote: "Aceptar la oscuridad no nos hunde. Es lo que deja pasar la luz.",
  closing: { line1: "Solo hay una vida.", line2: "Es esta." },
  closingSub: "Pierde el miedo al qué dirán. Inténtalo.",
};

export type Pillar = {
  numeral: string;
  title: string;
  /** Texto corto: Inicio */
  text: string;
  /** Texto largo: Filosofía */
  long: string[];
  /** Frase destacada del capítulo */
  line: string;
};

export const pillars: Pillar[] = [
  {
    numeral: "I",
    title: "Catedral",
    text: "Las catedrales góticas se levantaron para dejar entrar la luz: piedra oscura, vitrales encendidos. La sombra y la luz se necesitan. De ahí nace nuestra estética.",
    long: [
      "Antes de la ropa estuvo la piedra. Las catedrales góticas nos enseñaron algo que nunca olvidamos: muros pesados y oscuros que, de repente, se abren en vitrales llenos de luz.",
      "Gárgolas, arcos apuntados, sombras largas. Una estética que no esconde lo oscuro: lo talla, lo convierte en arte y lo deja a la vista. Esa es la base visual de cada pieza JHONDESER.",
    ],
    line: "La sombra también es belleza.",
  },
  {
    numeral: "II",
    title: "Sombra",
    text: "Mirar la oscuridad de frente es parte de cualquier proceso interior. Lo que aceptas deja de controlarte, y del otro lado está la luz.",
    long: [
      "Todos cargamos un lado oscuro: miedos, rabia, dudas, pérdidas. La reacción fácil es taparlo y seguir. Nosotros creemos en lo contrario.",
      "Mirar la sombra de frente es el principio de cualquier proceso interior. Lo que nombras pierde poder sobre ti. Y cuando dejas de huir de la oscuridad, descubres que era el camino hacia la luz.",
    ],
    line: "Lo que aceptas deja de controlarte.",
  },
  {
    numeral: "III",
    title: "Vértigo",
    text: "Skate, snowboard, highline. Deportes donde la caída es real y el miedo también. Ahí, cerca del borde, es donde más vivos nos sentimos.",
    long: [
      "Venimos del skate, del snowboard, del highline. Deportes donde la caída es real y el cuerpo sabe que cada error cuesta.",
      "No buscamos el peligro por el peligro: entrenamos, caemos, nos levantamos y lo volvemos a intentar. Respeto por el vacío, no desprecio. Pero es ahí, cerca del borde y con el miedo encima, donde la vida se siente más clara.",
    ],
    line: "Cerca del borde, más vivos.",
  },
  {
    numeral: "IV",
    title: "Ritmo",
    text: "Música y arte urbano: crear y enseñarlo sin pedir permiso. Subirse al escenario o pintar el muro es otra forma de saltar al vacío.",
    long: [
      "La música y el arte urbano son otra forma de saltar al vacío: subirse a un escenario, soltar una letra propia, pintar un muro que todo el mundo va a mirar.",
      "A veces el mayor miedo no es caer de la tabla, sino el qué dirán. Vivir a tu ritmo es seguir tu propio compás aunque nadie más lo escuche todavía.",
    ],
    line: "Tu compás, aunque nadie lo escuche.",
  },
];

export const philosophy = {
  intro:
    "JHONDESER nace de dos lugares que parecen opuestos: el silencio de una catedral y el ruido de unas ruedas sobre el asfalto. Los une una misma certeza.",
  mementoMori: { latin: "Memento mori", meaning: "Recuerda que vas a morir." },
  mementoVivere: { latin: "Memento vivere", meaning: "Recuerda vivir." },
  mementoText:
    "El arte gótico lo tallaba en sus tumbas. Quien camina por una cinta suspendida en el aire lo siente en el pecho. No es una idea triste: es la razón para no esperar más.",
};

/**
 * Color de acento. Uso escaso: solo en la raíz III (Vértigo), en el cierre
 * del Inicio y en el subrayado de algunos enlaces al pasar el ratón.
 * La base sigue siendo negro carbón y plata envejecida.
 */
export const accent = {
  name: "Rojo Pulso",
  cssVar: "--rojo-pulso",
  noche: "#7a1414",
  dia: "#8f1d1d",
  meaning:
    "La sangre que el corazón bombea con fuerza cada día de nuestra vida hasta que morimos. Une Memento mori y Memento vivere: se lee como pulso y vida, nunca como herida.",
  pillar: 2,
};
