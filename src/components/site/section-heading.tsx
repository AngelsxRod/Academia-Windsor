import { Crown } from "lucide-react";

import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
};

/** Encabezado de sección con la coronita del logo como sello de la marca. */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  tone = "light",
  className,
  as: Heading = "h2",
}: Props) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase",
            tone === "light" ? "text-coral" : "text-gold"
          )}
        >
          <Crown aria-hidden className="size-4" />
          {eyebrow}
        </p>
      )}
      <Heading
        className={cn(
          "text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl",
          tone === "dark" && "text-white"
        )}
      >
        {title}
      </Heading>
      {text && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            tone === "light" ? "text-muted-foreground" : "text-white/75"
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}
