import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

type Props = {
  eyebrow?: string;
  title?: string;
  text?: string;
};

/** Franja final para invitar a contactar a la academia. */
export function CtaBand({
  eyebrow = "Aprende un nuevo idioma",
  title = "¡Comienza ahora!",
  text = "Descubre el placer de aprender idiomas con nuestros tutores expertos. Escríbenos y te ayudamos a elegir tu plan.",
}: Props) {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="bg-royal relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-14 text-center text-white sm:px-12 sm:py-20">
        <div
          aria-hidden
          className="absolute -top-24 -right-24 size-72 rounded-full border-[28px] border-gold/15"
        />
        <div
          aria-hidden
          className="absolute -bottom-28 -left-20 size-72 rounded-full border-[28px] border-sky/15"
        />
        <p className="relative text-xs font-bold tracking-[0.22em] text-gold uppercase">{eyebrow}</p>
        <h2 className="relative mx-auto mt-4 max-w-2xl text-4xl font-semibold sm:text-6xl">{title}</h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/75">{text}</p>
        <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="gold" size="lg">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp className="size-5" />
              Escríbenos por WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-white">
            <Link href="/planes">
              Ver los planes
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
