"use client";

import { useEffect, useState } from "react";

import { languages } from "@/lib/languages";

/**
 * Cambia el saludo cada pocos segundos: Hola, Hello, Bonjour...
 * Si la persona prefiere menos movimiento, se queda fijo en "Hola".
 */
export function GreetingRotator() {
  const [index, setIndex] = useState(1);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % languages.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const current = languages[index];

  return (
    <span className="relative inline-block">
      <span
        key={current.greeting}
        lang={current.lang}
        className="animate-word-in inline-block text-gold italic"
      >
        {current.greeting}
      </span>
    </span>
  );
}
