/** Datos de contacto y navegación compartidos por todo el sitio. */
export const site = {
  name: "Academia Windsor",
  tagline: "Aprende, crece y conecta",
  description:
    "Academia de idiomas en Guatemala: clases privadas, corporativas y grupales en línea de inglés, español, francés, alemán, italiano y portugués.",
  phoneDisplay: "+502 4665-4564",
  phoneHref: "tel:+50246654564",
  email: "academiawindsorgt@gmail.com",
  instagramHandle: "@academiawindsor.gt",
  instagramUrl: "https://www.instagram.com/academiawindsor.gt",
  whatsappUrl:
    "https://wa.me/50246654564?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20m%C3%A1s%20informaci%C3%B3n.",
} as const;

export const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Planes", href: "/planes" },
  { label: "Tutores", href: "/tutores" },
  { label: "Contacto", href: "/contacto" },
] as const;
