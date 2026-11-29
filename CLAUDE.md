# Adrian Acoustics: guía para Claude

Sitio web en **español** de Adrian Acoustics: altavoces que también son maceteros (Gala, Strata, Atlas, Decora, Mini Gala) y accesorios (Stand, Cable para altavoces). Empresa fundada en 1973 en Nueva York.

## Stack

- React 19 + TypeScript (strict) + Vite 6
- Tailwind CSS v4: tokens en `src/index.css` dentro de `@theme` (no hay `tailwind.config`)
- Componentes estilo shadcn/ui en `src/components/ui/` (cva + tailwind-merge, `cn()` en `src/lib/utils.ts`)
- lucide-react para íconos · react-router-dom v7

## Comandos

Gestor de paquetes: **yarn** (v1, `yarn.lock`). No usar npm: crea `package-lock.json` y reescribe `yarn.lock`.

```bash
yarn install
yarn dev         # http://localhost:5173
yarn typecheck   # tsc -b --noEmit (debe pasar siempre antes de commitear)
yarn build
```

## Estructura

- `src/pages/`: `home`, `products` (/productos), `product` (/productos/:slug), `accessories` (/accesorios), `accessory` (/accesorios/:slug), `about` (/nosotros), `contact` (/contacto), `not-found`
- `src/components/layout/`: `header`, `footer`, `layout` (incluye ScrollToTop y Toast), `cta-banner`, `cart-sheet` (panel del carrito, `<dialog>` nativo)
- `src/components/product/`: `catalog` (filtros + buscador), `product-card`, `product-gallery` (con zoom)
- `src/components/ui/`: `button`, `badge`, `card`, `breadcrumb`, `line-caption`, `option-group`, `quantity-input`, `swatch-picker`, `tabs`
- `src/data/`: `products.ts`, `company.ts`, `types.ts`. **Todo el contenido vive aquí, no en los componentes.**
- `src/context/cart.tsx`: carrito en memoria (sin checkout)
- `public/img/`: fotos TEMPORALES; se reemplazan por las reales con el mismo nombre (ver tabla en `README.md`)

## Sistema de diseño (respetar siempre)

- Fuente: **Plus Jakarta Sans** en todo el sitio. Títulos en 800 con letter-spacing negativo. Nada de serif.
- Colores: cobre `#b4643a` (acento, `copper`), piedra `#f0ece6` (`stone`), fondo `#faf9f7` (`background`), carbón `#262626` (`charcoal`), texto `#3d3a36` (`text`).
- Eyebrows: utilidad `eyebrow` (mayúsculas, tracking amplio, cobre).
- Leyendas con línea de cobre: componente `LineCaption`.
- Botones: `Button` / `buttonVariants` con variantes `default` (oscuro), `accent` (cobre), `outline`.
- Usar tokens y componentes existentes. **No** meter colores sueltos (`bg-[#...]`) ni duplicar componentes; si falta un token, añadirlo a `@theme`.
- Contenedor de página: utilidad `container-page`.

## Forma de trabajar

1. El usuario manda capturas de diseño; convertirlas en código **lo más fiel posible**, reutilizando componentes.
2. Todo responsive (escritorio, tablet, celular). Sin versión móvil → adaptarla con criterio.
3. Accesibilidad básica: roles ARIA, foco visible, objetivos táctiles de mínimo 44px, textos alternativos.
4. Si el diseño no aclara un comportamiento, decidir con criterio y explicar la decisión. Si es importante o difícil de deshacer, preguntar antes.
5. **No inventar datos** (especificaciones, precios, reseñas, logos). Dejar el hueco preparado en `src/data/` y avisar.
6. Ser directo y sincero: señalar problemas de UX o de coherencia en los diseños.
7. Responder en español.

## Pendiente

- Reemplazar fotos temporales por las reales
- Conectar el formulario de contacto (`src/pages/contact.tsx`; ahora solo simula el envío)
- Checkout del carrito: el panel del carrito (`cart-sheet.tsx`) existe, pero su botón "Consultar pedido" lleva a /contacto
- Especificaciones de los productos que no son Gala
- Logos de marcas en Nosotros (ahora son texto; campo `logo` en `src/data/company.ts`)
