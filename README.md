# JHONDESER — web

Web de la marca de streetwear gótico industrial JHONDESER, hecha con Next.js (App Router) y React.

## Arrancar

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estructura

```
app/
  layout.tsx          Layout global: fuentes, header, footer
  globals.css         Sistema visual (colores, tipografía, botones, nav)
  page.tsx            Inicio
  page.module.css     Estilos del Inicio
  coleccion/page.tsx  Colección (pendiente)
  filosofia/page.tsx  Filosofía (pendiente)
  contacto/page.tsx   Contacto (pendiente)
  not-found.tsx       Página 404
components/
  Header.tsx          Navegación (menú móvil incluido)
  Footer.tsx
  PageIntro.tsx       Cabecera común de páginas interiores
  Sparkle.tsx         Destello de cuatro puntas (ornamento de marca)
lib/
  site.ts             Nombre, claims y enlaces del menú
  products.ts         Productos (datos provisionales)
public/
  brand/              Logos con fondo transparente
  images/             Fotografía
```
