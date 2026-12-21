import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Globe2, HeartHandshake, Lightbulb } from "lucide-react";

import { CtaBand } from "@/components/site/cta-band";
import { FeatureGrid } from "@/components/site/feature-grid";
import { SectionHeading } from "@/components/site/section-heading";
import { languages } from "@/lib/languages";

export const metadata: Metadata = {
  title: "Tutores",
  description:
    "Conoce al equipo de profesores de Academia Windsor: expertos en inglés, francés, alemán, italiano, portugués y español.",
};

const tutors: Record<string, string> = {
  Inglés:
    "Nuestros profesores de inglés cuentan con una sólida formación en la enseñanza del idioma y una experiencia significativa en la formación de estudiantes de todos los niveles. Utilizan métodos dinámicos y personalizados para garantizar que cada alumno desarrolle sus habilidades lingüísticas de manera efectiva y divertida.",
  Francés:
    "Con una experiencia extensa en la enseñanza del francés, nuestros instructores están especializados en la combinación de la gramática con la inmersión cultural. Este enfoque permite a los estudiantes no solo aprender el idioma, sino también entender y apreciar la rica cultura francófona.",
  Alemán:
    "Nuestros expertos en alemán están altamente calificados y cuentan con una experiencia notable en la preparación de exámenes oficiales. Ofrecen técnicas de estudio y prácticas efectivas que ayudan a los estudiantes a alcanzar sus objetivos académicos y profesionales en el idioma.",
  Italiano:
    "Los profesores de italiano de nuestra academia tienen una formación académica sólida y una profunda pasión por la literatura y la cultura italianas. Su metodología se enfoca en una enseñanza interactiva que enriquece la experiencia del aprendizaje del idioma.",
  Portugués:
    "Especializados en el portugués y la lingüística aplicada, nuestros profesores brindan una enseñanza moderna y rigurosa. Utilizan enfoques prácticos y efectivos para ayudar a los estudiantes a lograr una comunicación fluida en el idioma.",
  Español:
    "Nuestros profesores de español poseen una amplia experiencia en la enseñanza del idioma, tanto para hablantes nativos como para estudiantes internacionales. Utilizan métodos interactivos y personalizados para facilitar el aprendizaje y la inmersión en la rica cultura hispanohablante.",
};

const order = ["Inglés", "Francés", "Alemán", "Italiano", "Portugués", "Español"];

const reasons = [
  {
    title: "Experiencia internacional",
    description:
      "Nuestros profesores han trabajado y vivido en países donde se hablan los idiomas que enseñan, ofreciendo una perspectiva auténtica.",
    icon: Globe2,
  },
  {
    title: "Métodos innovadores",
    description:
      "Emplean técnicas de enseñanza actualizadas y probadas para garantizar una experiencia de aprendizaje efectiva.",
    icon: Lightbulb,
  },
  {
    title: "Enfoque personalizado",
    description:
      "Adaptan las clases a las necesidades individuales para maximizar el progreso de cada estudiante.",
    icon: BadgeCheck,
  },
  {
    title: "Compromiso con el éxito",
    description:
      "Están dedicados a tu progreso y te apoyan en cada paso de tu camino hacia el dominio del idioma.",
    icon: HeartHandshake,
  },
];

export default function TutorsPage() {
  return (
    <>
      <section className="bg-royal text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            as="h1"
            tone="dark"
            eyebrow="Tutores"
            title={
              <>
                Conoce a nuestro equipo de <span className="text-gold italic">profesores</span>
              </>
            }
            text="En Academia Windsor, nuestro equipo de profesores está compuesto por expertos altamente capacitados y apasionados por la enseñanza de idiomas. Procedentes de diversas partes del mundo, nuestros docentes combinan su experiencia internacional con un profundo conocimiento de los idiomas que enseñan."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {order.map((name) => {
            const language = languages.find((l) => l.name === name)!;
            return (
              <li
                key={name}
                className="group relative overflow-hidden rounded-3xl border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span
                  aria-hidden
                  lang={language.lang}
                  className="font-display pointer-events-none absolute right-5 -bottom-3 text-6xl text-navy/5 italic transition-colors group-hover:text-gold/25"
                >
                  {language.greeting}
                </span>
                <Image
                  src={language.flag}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 rounded-full shadow ring-4 ring-paper"
                />
                <h2 className="mt-5 text-2xl font-semibold">
                  Profesores de <span className="text-coral">{name.toLowerCase()}</span>
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{tutors[name]}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-muted/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading eyebrow="Por qué con nosotros" title="¿Por qué elegir a nuestros profesores?" />
          <FeatureGrid className="mt-14" items={reasons} columns={4} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
