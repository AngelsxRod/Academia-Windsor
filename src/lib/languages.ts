import type { StaticImageData } from "next/image";

import ingles from "@/assets/images/flag-ingles.png";
import espanol from "@/assets/images/flag-espanol.png";
import frances from "@/assets/images/flag-frances.png";
import aleman from "@/assets/images/flag-aleman.png";
import italiano from "@/assets/images/flag-italiano.png";
import portugues from "@/assets/images/flag-portugues.png";

export type Language = {
  name: string;
  greeting: string;
  description: string;
  flag: StaticImageData;
  /** Código de idioma para lectores de pantalla (atributo lang). */
  lang: string;
};

export const languages: Language[] = [
  {
    name: "Inglés",
    greeting: "Hello",
    lang: "en",
    description: "Domina el idioma global de los negocios y la comunicación.",
    flag: ingles,
  },
  {
    name: "Español",
    greeting: "Hola",
    lang: "es",
    description: "Aprende uno de los idiomas más hablados en el mundo.",
    flag: espanol,
  },
  {
    name: "Francés",
    greeting: "Bonjour",
    lang: "fr",
    description: "Sumérgete en el idioma del amor y la diplomacia.",
    flag: frances,
  },
  {
    name: "Alemán",
    greeting: "Hallo",
    lang: "de",
    description: "Explora el idioma de la ingeniería y la innovación.",
    flag: aleman,
  },
  {
    name: "Italiano",
    greeting: "Ciao",
    lang: "it",
    description: "Experimenta la belleza del idioma y la cultura italiana.",
    flag: italiano,
  },
  {
    name: "Portugués",
    greeting: "Olá",
    lang: "pt",
    description: "Aprende el idioma de Portugal y Brasil.",
    flag: portugues,
  },
];
