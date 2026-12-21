import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

import { SectionHeading } from "@/components/site/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos por WhatsApp, Instagram, correo o llámanos. Te ayudamos a elegir tu plan.",
};

const channels = [
  {
    label: "WhatsApp",
    value: site.phoneDisplay,
    hint: "La forma más rápida de hablar con nosotros.",
    href: site.whatsappUrl,
    external: true,
    icon: FaWhatsapp,
    tone: "bg-[#25d366] text-white",
  },
  {
    label: "Instagram",
    value: site.instagramHandle,
    hint: "Novedades, tips y la vida en la academia.",
    href: site.instagramUrl,
    external: true,
    icon: FaInstagram,
    tone: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white",
  },
  {
    label: "Correo",
    value: site.email,
    hint: "Para consultas con más detalle.",
    href: `mailto:${site.email}`,
    external: false,
    icon: Mail,
    tone: "bg-gold text-navy",
  },
  {
    label: "Teléfono",
    value: site.phoneDisplay,
    hint: "Llámanos y resolvemos tus dudas.",
    href: site.phoneHref,
    external: false,
    icon: Phone,
    tone: "bg-primary text-primary-foreground",
  },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="font-display pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 text-[12rem] leading-none whitespace-nowrap text-navy/[0.04] italic sm:text-[18rem]"
      >
        ¡Hola!
      </div>
      <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          as="h1"
          eyebrow="Contacto"
          title={
            <>
              <span className="underline-gold">Hablemos</span>, en el idioma que quieras
            </>
          }
          text="Cuéntanos qué idioma quieres aprender y te ayudamos a encontrar el plan ideal. También puedes preguntarnos por tu clase de prueba gratuita."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {channels.map((c) => {
            const Icon = c.icon;
            return (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full items-start gap-5 rounded-3xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:ring-[3px] focus-visible:ring-ring/60"
                >
                  <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${c.tone}`}>
                    <Icon aria-hidden className="size-7" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between text-sm font-bold tracking-[0.15em] text-coral uppercase">
                      {c.label}
                      <ArrowUpRight
                        aria-hidden
                        className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                    <span className={`font-display mt-1 block font-semibold [overflow-wrap:anywhere] ${c.value.length > 20 ? "text-base sm:text-xl" : "text-xl sm:text-2xl"}`}>
                      {c.value}
                    </span>
                    <span className="mt-1 block text-muted-foreground">{c.hint}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
