import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/images/logo.png";
import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3 rounded-full", className)}
      aria-label="Academia Windsor, ir al inicio"
    >
      <Image
        src={logo}
        alt=""
        width={48}
        height={48}
        priority
        className="size-11 rounded-full ring-2 ring-gold/70 transition-transform duration-300 group-hover:-rotate-6 sm:size-12"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-semibold sm:text-xl",
            light ? "text-white" : "text-navy"
          )}
        >
          Academia Windsor
        </span>
        <span
          className={cn(
            "mt-1 text-[0.65rem] font-semibold tracking-[0.22em] uppercase",
            light ? "text-gold" : "text-coral"
          )}
        >
          Escuela de idiomas
        </span>
      </span>
    </Link>
  );
}
