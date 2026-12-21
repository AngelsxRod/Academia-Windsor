import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Mail, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { Faq } from "@/components/site/faq";
import { FeatureGrid } from "@/components/site/feature-grid";
import { ProcessSteps } from "@/components/site/process-steps";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import type { Plan } from "@/lib/plans";
import { site } from "@/lib/site";

/** Plantilla común para las páginas de cada plan. */
export function PlanPage({ plan }: { plan: Plan }) {
  return (
    <>
      {/* Portada del plan */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image
          src={plan.image}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="-z-10 object-cover opacity-35"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/30"
        />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <Link
            href="/planes"
            className="inline-flex items-center gap-1 rounded-full text-sm font-semibold text-white/75 hover:text-white"
          >
            <ChevronLeft aria-hidden className="size-4" />
            Todos los planes
          </Link>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">
            {plan.hero.title} <span className="text-gold italic">{plan.hero.highlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">{plan.hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp className="size-5" />
                Pide información
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-white">
              <Link href="/contacto">Otras formas de contacto</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Qué ofrecemos */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading eyebrow="Lo que incluye" title={plan.offer.title} text={plan.offer.text} />
        <FeatureGrid
          className="mt-14"
          items={plan.offer.items}
          columns={plan.offer.items.length === 3 ? 3 : 4}
        />
      </section>

      {plan.benefits && (
        <section className="bg-muted/60">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <SectionHeading eyebrow="Ventajas" title={plan.benefits.title} text={plan.benefits.text} />
            <FeatureGrid className="mx-auto mt-14 max-w-5xl" items={plan.benefits.items} columns={2} />
          </div>
        </section>
      )}

      {plan.process && (
        <section className="bg-royal text-white">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <SectionHeading
              tone="dark"
              eyebrow="Paso a paso"
              title={plan.process.title}
              text={plan.process.text}
            />
            <div className="mt-16">
              <ProcessSteps steps={plan.process.steps} />
            </div>
          </div>
        </section>
      )}

      {plan.faq && (
        <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-28">
          <SectionHeading eyebrow="Dudas" title={plan.faq.title} text={plan.faq.text} />
          <div className="mt-12">
            <Faq items={plan.faq.items} />
          </div>
        </section>
      )}

      {plan.contact && (
        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-[2rem] border-2 border-dashed border-navy/20 bg-card p-8 sm:p-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">{plan.contact.title}</h2>
              <p className="mt-3 text-lg text-muted-foreground">{plan.contact.text}</p>
            </div>
            <ul className="space-y-3">
              <li>
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-[#25d366]/10 px-4 py-3 font-semibold transition hover:bg-[#25d366]/20"
                >
                  <FaWhatsapp aria-hidden className="size-5 text-[#128c4a]" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-3 rounded-2xl bg-secondary px-4 py-3 font-semibold transition hover:bg-secondary/70"
                >
                  <Phone aria-hidden className="size-5 text-primary" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 rounded-2xl bg-gold-soft/60 px-4 py-3 font-semibold [overflow-wrap:anywhere] transition hover:bg-gold-soft"
                >
                  <Mail aria-hidden className="size-5 shrink-0 text-navy" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
