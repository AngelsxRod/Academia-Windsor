import Image from "next/image";

import { languages } from "@/lib/languages";
import { cn } from "@/lib/utils";

const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1"];

/** Los idiomas como sellos de pasaporte. */
export function LanguageStamps() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {languages.map((language, i) => (
        <li
          key={language.name}
          className={cn(
            "group relative rounded-3xl bg-card p-2 shadow-sm transition-all duration-300 hover:rotate-0 hover:-translate-y-1 hover:shadow-xl",
            tilts[i % tilts.length]
          )}
        >
          <div className="flex h-full items-start gap-5 rounded-[1.3rem] border-2 border-dashed border-navy/20 p-6 group-hover:border-gold">
            <Image
              src={language.flag}
              alt=""
              width={64}
              height={64}
              className="size-16 shrink-0 rounded-full shadow-md ring-4 ring-paper"
            />
            <div>
              <p
                lang={language.lang}
                className="font-display text-sm text-coral italic"
              >
                {language.greeting}
              </p>
              <h3 className="text-2xl font-semibold">{language.name}</h3>
              <p className="mt-2 text-muted-foreground">{language.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
