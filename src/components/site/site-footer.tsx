import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

import { Logo } from "@/components/site/logo";
import { navItems, site } from "@/lib/site";
import { plans } from "@/lib/plans";

export function SiteFooter() {
  return (
    <footer className="bg-royal text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr] lg:px-8">
        <div className="md:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="font-display mt-6 max-w-sm text-2xl leading-snug text-white/90">
            Aprende, crece y <span className="text-gold italic">conecta</span>.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${site.instagramHandle}`}
              className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-gold hover:text-navy"
            >
              <FaInstagram className="size-5" />
            </a>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escríbenos por WhatsApp"
              className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-gold hover:text-navy"
            >
              <FaWhatsapp className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-gold uppercase">
            Explora
          </h2>
          <ul className="mt-4 space-y-2 text-white/80">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            {plans.map((plan) => (
              <li key={plan.href}>
                <Link href={plan.href} className="hover:text-white hover:underline">
                  {plan.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-gold uppercase">
            Contáctanos
          </h2>
          <ul className="mt-4 space-y-3 text-white/80">
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
                <Phone aria-hidden className="size-4 text-gold" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 [overflow-wrap:anywhere] hover:text-white"
              >
                <Mail aria-hidden className="size-4 shrink-0 text-gold" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-sm text-white/60 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
