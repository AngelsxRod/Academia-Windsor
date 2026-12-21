import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Quote } from "lucide-react";

import { CtaBand } from "@/components/site/cta-band";
import { GreetingMarquee } from "@/components/site/greeting-marquee";
import { GreetingRotator } from "@/components/site/greeting-rotator";
import { LanguageStamps } from "@/components/site/language-stamps";
import { PlanCards } from "@/components/site/plan-cards";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { languages } from "@/lib/languages";
import logo from "@/assets/images/logo.png";
import equipo from "@/assets/images/equipo.jpg";

const highlights = ["Clases personalizadas", "Lecciones 100% en línea", "Tutores certificados"];

export default function HomePage() {
  return (
    <>
      {/* Portada */}
      <section className="bg-royal relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pt-20 lg:pb-28">
          <div>
            <Badge variant="glass" className="mb-6 px-4 py-1.5 text-left text-sm font-medium whitespace-normal">
              Tu futuro es hablar otro idioma, ¿estás listo para entenderlo?
            </Badge>
            <h1 className="text-5xl leading-[1.02] font-semibold sm:text-6xl lg:text-7xl">
              Di <GreetingRotator /> <br className="hidden sm:block" />
              al mundo.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Descubre el mundo a través de los idiomas: aprende, crece y conecta en Academia
              Windsor. Clases de inglés, español, francés, alemán, italiano y portugués,
              efectivas y divertidas.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="gold" size="lg">
                <Link href="/planes">
                  Conoce los planes
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-white">
                <Link href="/contacto">Contáctanos</Link>
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white/85">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-gold text-navy">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* El león rodeado de los idiomas que enseñamos */}
          <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
            <div
              aria-hidden
              className="absolute inset-0 rounded-full border border-dashed border-white/25"
            />
            <div aria-hidden className="absolute inset-[14%] rounded-full bg-gold/10 blur-2xl" />
            <Image
              src={logo}
              alt="León con corona, el escudo de Academia Windsor"
              priority
              className="absolute inset-[18%] size-[64%] rounded-full shadow-2xl ring-4 ring-gold"
            />
            {languages.map((language, i) => {
              const angle = (i / languages.length) * 2 * Math.PI - Math.PI / 2;
              const x = 50 + 50 * Math.cos(angle);
              const y = 50 + 50 * Math.sin(angle);
              return (
                <Image
                  key={language.name}
                  src={language.flag}
                  alt={language.name}
                  width={56}
                  height={56}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="absolute size-11 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-lg ring-4 ring-navy sm:size-14"
                />
              );
            })}
          </div>
        </div>
      </section>

      <GreetingMarquee />

      {/* Idiomas */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Seis idiomas, un mismo lugar"
          title={
            <>
              Idiomas que <span className="underline-gold">ofrecemos</span>
            </>
          }
          text="Elige el idioma que te abre la próxima puerta: para tu trabajo, tus estudios o ese viaje que tienes pendiente."
        />
        <div className="mt-14">
          <LanguageStamps />
        </div>
      </section>

      {/* Misión */}
      <section className="bg-muted/60">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="relative">
            <div aria-hidden className="absolute -inset-3 rotate-2 rounded-[2rem] bg-gold" />
            <Image
              src={equipo}
              alt="Estudiantes trabajando juntos en una mesa"
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
              placeholder="blur"
            />
            <figure className="absolute -bottom-8 left-4 max-w-xs -rotate-2 rounded-2xl bg-card p-5 shadow-xl sm:left-8">
              <Quote aria-hidden className="size-6 text-coral" />
              <blockquote className="font-display mt-2 text-xl leading-snug">
                ¡Te esperamos en nuestra academia!
              </blockquote>
            </figure>
          </div>
          <div className="pt-6 lg:pt-0">
            <SectionHeading
              align="left"
              eyebrow="Nuestra misión"
              title={
                <>
                  Domina el inglés, alemán, francés <span className="text-coral italic">y más</span>
                </>
              }
            />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Nuestra misión es crear un ambiente de aprendizaje estimulante y acogedor donde
                puedas mejorar tus habilidades lingüísticas de manera significativa. Ya sea que
                desees aprender un nuevo idioma por razones profesionales, académicas o personales,
                estamos aquí para ayudarte en cada paso del camino.
              </p>
              <p>
                Nuestro equipo de profesores altamente calificados está comprometido a brindar la
                mejor enseñanza posible, utilizando métodos innovadores y materiales actualizados.
              </p>
            </div>
            <Button asChild size="lg" className="mt-8">
              <Link href="/tutores">
                Conoce a los tutores
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Planes */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Planes"
          title="Una forma de aprender para cada quien"
          text="Clases privadas, programas para empresas o grupos en línea. Tú eliges cómo empezar."
        />
        <div className="mt-14">
          <PlanCards />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
