import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Building2,
  CalendarClock,
  Gauge,
  Globe,
  GraduationCap,
  LifeBuoy,
  Lightbulb,
  MonitorSmartphone,
  PencilRuler,
  Settings2,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  UserCheck,
  Users,
  Clock,
} from "lucide-react";

import corporativas from "@/assets/images/clases-corporativas.jpg";
import privadas from "@/assets/images/clases-privadas.jpg";
import grupales from "@/assets/images/clases-grupales.jpg";

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Plan = {
  slug: string;
  href: string;
  name: string;
  /** Frase corta que aparece en la tarjeta del plan. */
  idealFor: string;
  summary: string;
  hero: { title: string; highlight: string; text: string };
  image: StaticImageData;
  imageAlt: string;
  offer: { title: string; text: string; items: Feature[] };
  benefits?: { title: string; text?: string; items: Feature[] };
  process?: { title: string; text?: string; steps: { title: string; description: string }[] };
  faq?: { title: string; text?: string; items: { question: string; answer: string }[] };
  contact?: { title: string; text: string };
};

export const plans: Plan[] = [
  {
    slug: "clases-privadas",
    href: "/planes/clases-privadas",
    name: "Clases privadas",
    idealFor: "Para ti, a tu ritmo",
    summary:
      "Nuestras clases privadas están diseñadas para proporcionar una experiencia de aprendizaje intensa y personalizada.",
    hero: {
      title: "Clases privadas personalizadas",
      highlight: "para ti",
      text: "Un tutor dedicado, un plan hecho a tu medida y el horario que mejor te quede.",
    },
    image: privadas,
    imageAlt: "Estudiante tomando notas durante una clase privada",
    offer: {
      title: "¿Qué ofrecemos en nuestras clases privadas presenciales?",
      text: "Nuestras clases privadas están diseñadas para proporcionar una experiencia de aprendizaje intensa y personalizada. Esto es lo que ofrecemos:",
      items: [
        {
          title: "Clases personalizadas",
          description: "Diseñadas según tu nivel y objetivos específicos.",
          icon: Sparkles,
        },
        {
          title: "Horarios flexibles",
          description: "Elige el horario que mejor se adapte a tu agenda.",
          icon: CalendarClock,
        },
        {
          title: "Materiales exclusivos",
          description: "Utilizamos materiales y recursos adaptados a tus intereses y necesidades.",
          icon: BookOpen,
        },
        {
          title: "Tutorías intensivas",
          description: "Opciones de sesiones más largas para un aprendizaje más rápido.",
          icon: Timer,
        },
      ],
    },
    benefits: {
      title: "Ventajas de elegir clases privadas presenciales",
      text: "Las clases privadas presenciales ofrecen una serie de beneficios que mejoran tu experiencia de aprendizaje:",
      items: [
        {
          title: "Atención personalizada",
          description: "Recibe feedback directo y orientación individualizada de tu tutor.",
          icon: UserCheck,
        },
        {
          title: "Aprendizaje a tu ritmo",
          description: "Progreso adaptado a tus necesidades y velocidad de aprendizaje.",
          icon: Gauge,
        },
        {
          title: "Flexibilidad",
          description: "Horarios y ubicaciones adaptadas a tu conveniencia.",
          icon: Clock,
        },
        {
          title: "Enfoque en tus intereses",
          description:
            "El contenido del curso puede centrarse en temas que te interesen o sean relevantes para ti.",
          icon: Target,
        },
      ],
    },
    process: {
      title: "Nuestro proceso para clases privadas",
      text: "Sigue estos pasos para comenzar tu viaje de aprendizaje con nosotros:",
      steps: [
        {
          title: "Consulta inicial",
          description: "Realiza una evaluación inicial para determinar tu nivel y objetivos.",
        },
        {
          title: "Diseño del programa",
          description: "Creamos un plan de estudio adaptado a tus necesidades y metas.",
        },
        {
          title: "Programación de clases",
          description: "Establece tu horario y ubicación preferidos.",
        },
        {
          title: "Inicio de clases",
          description: "Comienza tus clases presenciales con un tutor dedicado a tu progreso.",
        },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      text: "Aquí respondemos a las dudas más comunes sobre nuestras clases privadas presenciales.",
      items: [
        {
          question: "¿Qué idiomas puedo estudiar en las clases privadas?",
          answer: "Ofrecemos clases en una variedad de idiomas. Contáctanos para conocer la disponibilidad.",
        },
        {
          question: "¿Puedo cambiar el horario de mis clases si lo necesito?",
          answer: "Sí, ofrecemos flexibilidad para ajustar tu horario según tus necesidades.",
        },
        {
          question: "¿Qué materiales necesito para las clases?",
          answer:
            "Nosotros proporcionamos todos los materiales necesarios. También puedes traer tus propios recursos si lo prefieres.",
        },
      ],
    },
    contact: {
      title: "Empieza hoy mismo",
      text: "¿Listo para comenzar? Contáctanos para más información o para agendar tu clase de prueba gratuita.",
    },
  },
  {
    slug: "clases-corporativas",
    href: "/planes/clases-corporativas",
    name: "Clases corporativas",
    idealFor: "Para equipos y empresas",
    summary:
      "Ofrecemos una variedad de servicios para satisfacer las necesidades de tu empresa. Nuestros programas están diseñados para todos los niveles y sectores.",
    hero: {
      title: "Clases corporativas",
      highlight: "para empresas",
      text: "Programas de idiomas para todos los niveles y sectores, pensados para los objetivos de tu equipo.",
    },
    image: corporativas,
    imageAlt: "Dos profesionales conversando en una sala de reuniones",
    offer: {
      title: "Servicios de inglés corporativo",
      text: "Ofrecemos una variedad de servicios para satisfacer las necesidades de tu empresa. Nuestros programas están diseñados para todos los niveles y sectores. Descubre cómo podemos ayudarte a alcanzar tus objetivos corporativos.",
      items: [
        {
          title: "Clases presenciales",
          description: "Instrucción cara a cara adaptada a tu horario y lugar.",
          icon: Building2,
        },
        {
          title: "Clases virtuales",
          description: "Flexibilidad total con clases en línea interactivas.",
          icon: MonitorSmartphone,
        },
        {
          title: "Cursos a medida",
          description: "Programas diseñados específicamente para tu industria y objetivos.",
          icon: PencilRuler,
        },
      ],
    },
    benefits: {
      title: "¿Por qué elegir nuestros cursos?",
      items: [
        {
          title: "Mejora de la comunicación internacional",
          description: "Optimiza las interacciones con clientes y socios globales.",
          icon: Globe,
        },
        {
          title: "Incremento de la productividad",
          description: "Reduce malentendidos y mejora la eficiencia en el trabajo.",
          icon: TrendingUp,
        },
        {
          title: "Desarrollo profesional",
          description: "Fomenta el crecimiento y la confianza de tus empleados.",
          icon: GraduationCap,
        },
        {
          title: "Adaptación a necesidades específicas",
          description: "Contenido personalizado que aborda los desafíos particulares de tu industria.",
          icon: Settings2,
        },
      ],
    },
    process: {
      title: "Cómo funciona nuestro proceso",
      steps: [
        {
          title: "Consulta inicial",
          description: "Evaluamos las necesidades de tu empresa y establecemos objetivos.",
        },
        {
          title: "Desarrollo del programa",
          description: "Creamos un curso personalizado que se ajusta a tus necesidades específicas.",
        },
        {
          title: "Implementación",
          description: "Iniciamos las clases en el formato que prefieras, ya sea presencial o en línea.",
        },
        {
          title: "Evaluación y feedback",
          description: "Monitoreamos el progreso y ajustamos el contenido según sea necesario.",
        },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          question: "¿Qué niveles de inglés cubren sus cursos?",
          answer: "Nuestros cursos están disponibles para todos los niveles, desde principiante hasta avanzado.",
        },
        {
          question: "¿Ofrecen descuentos para grupos grandes?",
          answer: "Sí, ofrecemos tarifas especiales para grupos y empresas con varios empleados.",
        },
        {
          question: "¿Cómo se adaptan los cursos a las necesidades de mi empresa?",
          answer:
            "Trabajamos directamente contigo para diseñar un programa que se ajuste a los objetivos y desafíos específicos de tu empresa.",
        },
        {
          question: "¿Cuál es la duración de los cursos?",
          answer:
            "La duración de los cursos se ajusta a las necesidades y metas de tu empresa, ofreciendo opciones de corto y largo plazo.",
        },
      ],
    },
    contact: {
      title: "Empieza hoy mismo",
      text: "¿Listo para comenzar? Contáctanos para más información o para agendar tu clase de prueba gratuita.",
    },
  },
  {
    slug: "clases-online",
    href: "/planes/clases-online",
    name: "Clases grupales en línea",
    idealFor: "Aprende en grupo, desde donde estés",
    summary:
      "Participa en nuestras clases grupales en línea y mejora tus habilidades junto a otros estudiantes. Ofrecemos una amplia gama de temas, adaptados a todos los niveles, con la flexibilidad que necesitas para aprender desde cualquier lugar.",
    hero: {
      title: "Clases grupales",
      highlight: "en línea",
      text: "Mejora tus habilidades junto a otros estudiantes, con la flexibilidad de aprender desde cualquier lugar.",
    },
    image: grupales,
    imageAlt: "Grupo de estudiantes atendiendo una clase",
    offer: {
      title: "Así aprendes en nuestras clases grupales",
      text: "Participa en nuestras clases grupales en línea y mejora tus habilidades junto a otros estudiantes. Ofrecemos una amplia gama de temas, adaptados a todos los niveles.",
      items: [
        {
          title: "Nuestro equipo de profesores",
          description:
            "Contamos con un equipo de profesores de calidad excepcional provenientes de todas partes del mundo. Cada uno de nuestros instructores ha sido cuidadosamente seleccionado por su experiencia, conocimientos y habilidad para enseñar. Nos enorgullece ofrecer una diversidad de perspectivas y enfoques que enriquecen el proceso de aprendizaje.",
          icon: Users,
        },
        {
          title: "Sistema de enseñanza personalizado",
          description:
            "Gracias a nuestro sistema de enseñanza innovador, disfrutarás de una experiencia educativa personalizada y efectiva que se adapta a tus necesidades específicas. Nuestros profesores están comprometidos con tu éxito y están capacitados para ayudarte a alcanzar tus objetivos lingüísticos, sin importar tu nivel actual.",
          icon: Lightbulb,
        },
        {
          title: "Apoyo de expertos",
          description:
            "Con la guía y el apoyo de nuestros expertos, estarás en el camino correcto para dominar un nuevo idioma y cumplir tus metas lingüísticas con confianza.",
          icon: LifeBuoy,
        },
      ],
    },
    contact: {
      title: "Únete a la próxima clase",
      text: "Escríbenos para conocer los horarios y niveles disponibles en las clases grupales en línea.",
    },
  },
];

export function getPlan(slug: string): Plan {
  const plan = plans.find((p) => p.slug === slug);
  if (!plan) throw new Error(`Plan no encontrado: ${slug}`);
  return plan;
}
