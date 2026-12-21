import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:py-32">
      <p className="font-display text-8xl font-semibold text-gold sm:text-9xl">404</p>
      <h1 className="mt-6 text-4xl font-semibold sm:text-5xl">
        Esta página se perdió <span className="text-coral italic">en la traducción</span>
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Lo sentimos, la página que estás buscando no pudo ser encontrada.
      </p>
      <Button asChild size="lg" className="mt-10">
        <Link href="/">
          <ArrowLeft />
          Volver al inicio
        </Link>
      </Button>
    </section>
  );
}
