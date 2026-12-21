import { FaWhatsapp } from "react-icons/fa";

import { site } from "@/lib/site";

/** Botón flotante de WhatsApp (reemplaza a react-floating-whatsapp). */
export function WhatsAppButton() {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed right-4 bottom-4 z-30 flex items-center gap-3 sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        ¿Hablamos?
      </span>
      <span className="relative grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgb(37_211_102/0.7)] transition-transform duration-300 group-hover:scale-105">
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30 [animation-duration:2.5s]"
        />
        <FaWhatsapp className="relative size-7" />
      </span>
    </a>
  );
}
