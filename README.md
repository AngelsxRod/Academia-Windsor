# Academia Windsor

Sitio web de Academia Windsor, escuela de idiomas en Guatemala.

Hecho con [Next.js](https://nextjs.org) (App Router), [Tailwind CSS 4](https://tailwindcss.com) y componentes de [shadcn/ui](https://ui.shadcn.com).

## Empezar

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Comandos

| Comando         | Qué hace                                                        |
| --------------- | --------------------------------------------------------------- |
| `npm run dev`   | Servidor de desarrollo                                          |
| `npm run build` | Genera el sitio estático en la carpeta `out/`                   |
| `npm run start` | Sirve la carpeta `out/` para probar la versión final localmente |
| `npm run lint`  | Revisa el código con ESLint                                     |

El sitio se exporta como HTML estático (`output: "export"` en `next.config.ts`), así que la carpeta `out/` se puede publicar en Vercel, Netlify, GitHub Pages o cualquier hosting estático.

## Dónde está cada cosa

```
src/
  app/                    Páginas (una carpeta por ruta)
    page.tsx              Inicio
    planes/               Planes y una página por plan
    tutores/              Tutores
    contacto/             Contacto
    globals.css           Colores, tipografía y estilos de la marca
  components/
    ui/                   Componentes de shadcn/ui (button, card, accordion, sheet, badge)
    site/                 Componentes propios del sitio (menú, pie de página, secciones)
  lib/
    site.ts               Teléfono, correo, redes y menú
    plans.ts              Contenido de cada plan (textos, preguntas frecuentes, pasos)
    languages.ts          Idiomas que se ofrecen
  assets/images/          Imágenes optimizadas
```

Para cambiar un texto de un plan, edita `src/lib/plans.ts`. Para cambiar el teléfono o el correo, edita `src/lib/site.ts`.

## Agregar componentes de shadcn/ui

```bash
npx shadcn@latest add dialog
```

La configuración está en `components.json`.
