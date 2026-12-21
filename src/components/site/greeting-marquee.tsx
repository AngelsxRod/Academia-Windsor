import { Crown } from "lucide-react";

import { languages } from "@/lib/languages";

const words = languages.flatMap((l) => [
  { text: l.greeting, lang: l.lang },
  { text: l.name, lang: "es" },
]);

/** Cinta animada con saludos en los seis idiomas. */
export function GreetingMarquee() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {words.map((w, i) => (
        <li key={`${w.text}-${i}`} className="flex items-center gap-8">
          <span
            lang={w.lang}
            className={
              i % 2 === 0
                ? "font-display text-3xl text-navy italic sm:text-4xl"
                : "text-sm font-bold tracking-[0.2em] text-navy/70 uppercase"
            }
          >
            {w.text}
          </span>
          <Crown aria-hidden className="size-5 text-navy/50" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Saludos en los idiomas que enseñamos" className="overflow-hidden bg-gold py-5">
      <div className="animate-marquee flex w-max motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
