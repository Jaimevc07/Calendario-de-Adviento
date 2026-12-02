import type { IconName } from "../components/Icons";

export type Fondo = "oscuro" | "rojo" | "salvia" | "crema" | "dorado";
export type Patron =
  | "liso"
  | "puntos"
  | "rayas"
  | "diagonal"
  | "chevron"
  | "cuadros"
  | "copos";
export type Diseno =
  | "numero" // número grande protagonista
  | "esquina" // número en la esquina + ilustración
  | "letras" // texto caligráfico + número
  | "ilustracion"; // ilustración grande con número encima

export interface Dia {
  dia: number;
  titulo: string;
  mensaje: string;
  icono?: IconName;
  /** Texto caligráfico para el diseño "letras" */
  letras?: string;
  fondo: Fondo;
  patron: Patron;
  diseno: Diseno;
  /** 0 = normal, 1 = especial, 2 = el más especial */
  especial: 0 | 1 | 2;
  /** Tamaño en móvil (3 columnas): [ancho, alto] */
  movil: [number, number];
  /** Tamaño en escritorio (6 columnas): [ancho, alto] */
  web: [number, number];
  /**
   * Imagen opcional que se muestra al abrir el día.
   * Coloca el archivo en /public/dias/ y escribe aquí la ruta, ej: "/dias/dia-01.jpg"
   */
  imagen?: string;
}

export const DIAS: Dia[] = [
  {
    dia: 1,
    titulo: "Nuestra cuenta regresiva",
    mensaje:
      "24 días, 24 razones más para quererte. Hoy empieza nuestra Navidad juntos.",
    letras: "Diciembre",
    icono: "copo",
    fondo: "oscuro",
    patron: "copos",
    diseno: "letras",
    especial: 1,
    movil: [2, 1],
    web: [2, 1],
  },
  {
    dia: 2,
    titulo: "Dulce como tú",
    mensaje:
      "Hoy te debo un detalle dulce… y un beso de regalo.",
    icono: "jengibre",
    fondo: "rojo",
    patron: "puntos",
    diseno: "esquina",
    especial: 0,
    movil: [1, 1],
    web: [1, 1],
  },
  {
    dia: 3,
    titulo: "Abrazo pendiente",
    mensaje:
      "Este calcetín guarda un vale por un abrazo largo, de esos que lo arreglan todo.",
    icono: "calcetin",
    fondo: "crema",
    patron: "liso",
    diseno: "esquina",
    especial: 0,
    movil: [1, 1],
    web: [1, 1],
  },
  {
    dia: 4,
    titulo: "Nuestro árbol",
    mensaje:
      "Decoremos juntos: cada adorno que pongamos será un recuerdo nuestro.",
    icono: "arbol",
    fondo: "salvia",
    patron: "copos",
    diseno: "ilustracion",
    especial: 0,
    movil: [1, 2],
    web: [2, 1],
  },
  {
    dia: 5,
    titulo: "Gracias por ti",
    mensaje:
      "Hoy doy gracias por cada día a tu lado. Eres mi mejor regalo.",
    fondo: "rojo",
    patron: "diagonal",
    diseno: "numero",
    especial: 0,
    movil: [1, 1],
    web: [2, 1],
  },
  {
    dia: 6,
    titulo: "Mitad y mitad",
    mensaje:
      "Lo dulce sabe mejor compartido, como todo contigo.",
    icono: "baston",
    fondo: "crema",
    patron: "rayas",
    diseno: "ilustracion",
    especial: 0,
    movil: [1, 2],
    web: [1, 2],
  },
  {
    dia: 7,
    titulo: "Noche de velitas",
    mensaje:
      "Encendamos una vela por cada sueño que queremos cumplir juntos.",
    icono: "vela",
    letras: "Velitas",
    fondo: "oscuro",
    patron: "copos",
    diseno: "ilustracion",
    especial: 1,
    movil: [2, 2],
    web: [2, 2],
  },
  {
    dia: 8,
    titulo: "Nuestra canción",
    mensaje:
      "Hoy suena nuestra canción. ¿Me concedes este baile?",
    icono: "campana",
    fondo: "salvia",
    patron: "liso",
    diseno: "ilustracion",
    especial: 0,
    movil: [1, 2],
    web: [1, 2],
  },
  {
    dia: 9,
    titulo: "Mi estrella",
    mensaje:
      "En cualquier cielo, tú siempre eres la estrella que me guía.",
    icono: "estrella",
    fondo: "rojo",
    patron: "liso",
    diseno: "esquina",
    especial: 0,
    movil: [1, 1],
    web: [1, 1],
  },
  {
    dia: 10,
    titulo: "Envuelto en cariño",
    mensaje:
      "No necesito moño ni papel: el mejor regalo es estar contigo.",
    icono: "lazo",
    fondo: "crema",
    patron: "liso",
    diseno: "esquina",
    especial: 0,
    movil: [1, 2],
    web: [1, 2],
  },
  {
    dia: 11,
    titulo: "Tú y yo",
    mensaje:
      "Hoy sin prisas: tú, yo y una tarde solo para nosotros.",
    letras: "Tú y yo",
    fondo: "oscuro",
    patron: "liso",
    diseno: "letras",
    especial: 0,
    movil: [2, 1],
    web: [2, 1],
  },
  {
    dia: 12,
    titulo: "Baila conmigo",
    mensaje:
      "Pon música navideña y baila conmigo en la sala, aunque nos salga fatal.",
    fondo: "rojo",
    patron: "rayas",
    diseno: "numero",
    especial: 0,
    movil: [1, 2],
    web: [1, 2],
  },
  {
    dia: 13,
    titulo: "Manos tibias",
    mensaje:
      "Si hace frío, mis manos están listas para tomar las tuyas.",
    icono: "guante",
    fondo: "salvia",
    patron: "chevron",
    diseno: "esquina",
    especial: 0,
    movil: [2, 1],
    web: [2, 1],
  },
  {
    dia: 14,
    titulo: "Chocolate para dos",
    mensaje:
      "Una taza de chocolate, una cobija y tú. Plan perfecto.",
    icono: "taza",
    fondo: "crema",
    patron: "puntos",
    diseno: "esquina",
    especial: 0,
    movil: [1, 1],
    web: [1, 1],
  },
  {
    dia: 15,
    titulo: "A mitad de camino",
    mensaje:
      "Vamos a mitad de diciembre y te quiero el doble que el día 1.",
    letras: "Te quiero",
    fondo: "oscuro",
    patron: "cuadros",
    diseno: "letras",
    especial: 0,
    movil: [2, 1],
    web: [2, 1],
  },
  {
    dia: 16,
    titulo: "Novenas juntos",
    mensaje:
      "Empiezan las novenas y posadas: cantar, compartir y celebrar es mejor de tu mano.",
    icono: "corona",
    letras: "¡Juntos!",
    fondo: "rojo",
    patron: "diagonal",
    diseno: "ilustracion",
    especial: 1,
    movil: [2, 2],
    web: [2, 2],
  },
  {
    dia: 17,
    titulo: "Bajo el muérdago",
    mensaje:
      "Te espero bajo el muérdago… no hace falta excusa, pero por si acaso.",
    icono: "acebo",
    fondo: "crema",
    patron: "liso",
    diseno: "esquina",
    especial: 0,
    movil: [1, 1],
    web: [1, 1],
  },
  {
    dia: 18,
    titulo: "Creciendo juntos",
    mensaje:
      "Como un árbol, lo nuestro crece cada año un poquito más fuerte.",
    icono: "arbol",
    fondo: "salvia",
    patron: "liso",
    diseno: "ilustracion",
    especial: 0,
    movil: [1, 2],
    web: [1, 1],
  },
  {
    dia: 19,
    titulo: "Maratón de películas",
    mensaje:
      "Hoy eliges tú la película navideña. Yo pongo las palomitas y los abrazos.",
    icono: "oso",
    fondo: "crema",
    patron: "liso",
    diseno: "esquina",
    especial: 0,
    movil: [1, 1],
    web: [1, 1],
  },
  {
    dia: 20,
    titulo: "Como niños",
    mensaje:
      "Contigo vuelvo a sentir la ilusión de la infancia. Hagamos algo divertido juntos.",
    icono: "muneco",
    fondo: "salvia",
    patron: "copos",
    diseno: "ilustracion",
    especial: 0,
    movil: [1, 2],
    web: [1, 1],
  },
  {
    dia: 21,
    titulo: "Un deseo",
    mensaje:
      "Mi deseo de este año ya se cumplió: eres tú.",
    icono: "esfera",
    fondo: "oscuro",
    patron: "cuadros",
    diseno: "ilustracion",
    especial: 0,
    movil: [2, 1],
    web: [1, 2],
  },
  {
    dia: 22,
    titulo: "Mi regalo favorito",
    mensaje:
      "Ya sé qué quiero de regalo: más tiempo contigo, sin relojes.",
    icono: "regalo",
    fondo: "crema",
    patron: "puntos",
    diseno: "ilustracion",
    especial: 0,
    movil: [2, 1],
    web: [1, 2],
  },
  {
    dia: 23,
    titulo: "¡Ya casi!",
    mensaje:
      "Mañana es Nochebuena y no hay lugar donde prefiera estar que a tu lado.",
    icono: "gorro",
    fondo: "rojo",
    patron: "puntos",
    diseno: "ilustracion",
    especial: 0,
    movil: [1, 1],
    web: [1, 2],
  },
  {
    dia: 24,
    titulo: "¡Feliz Nochebuena, amor!",
    mensaje:
      "Gracias por recorrer este diciembre conmigo. Que vengan muchas Navidades más juntos. Te amo. ¡Feliz Navidad!",
    icono: "estrella",
    letras: "Nochebuena",
    fondo: "dorado",
    patron: "copos",
    diseno: "letras",
    especial: 2,
    movil: [3, 2],
    web: [3, 2],
  },
];
