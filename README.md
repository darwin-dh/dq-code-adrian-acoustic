# Adrian Acoustics: React + TypeScript

Sitio de Adrian Acoustics con **React 19, TypeScript, Vite, Tailwind CSS v4 y componentes al estilo shadcn/ui**.

## Cómo correrlo

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # revisa tipos
npm run build      # producción en /dist
```

## Stack y por qué

| Pieza | Para qué |
|---|---|
| **Tailwind CSS v4** | Estilos con utilidades. Los colores, la fuente y los radios de tu diseño están como tokens en `src/index.css` (`bg-copper`, `bg-stone`, `text-foreground`…). |
| **shadcn/ui (estilo)** | Los componentes viven en `src/components/ui/` y son tuyos: puedes editarlos sin pelear con una librería. Ya está configurado (`components.json`), así que puedes añadir más con `npx shadcn@latest add dialog`, `sheet`, etc. |
| **class-variance-authority + tailwind-merge** | Variantes de componentes (`<Button variant="accent" size="lg">`) y la función `cn()` para combinar clases. |
| **lucide-react** | Íconos (los mismos que usa shadcn). |
| **react-router-dom v7** | Páginas con URL propia. |

## Páginas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/productos` | Catálogo con filtros y buscador |
| `/productos/:slug` | Ficha de producto (ej. `/productos/gala`), con galería, acabados, pestañas y especificaciones |
| `/accesorios` | Accesorios (Stand y Cable) |
| `/accesorios/:slug` | Ficha con variantes y tabla de precios (ej. `/accesorios/cable-para-altavoces`) |
| `/nosotros` | Historia 1973, cronología, marcas y "Nuestra esencia" |
| `/contacto` | Formulario de asesoría |

## Editar contenido

- **Productos y accesorios:** `src/data/products.ts`. Si un producto tiene `specs`, `gallery` o `highlights`, su ficha los muestra; si no, muestra lo básico.
- **Historia, marcas y esencia:** `src/data/company.ts`.
- **Tipos:** `src/data/types.ts`.

## Fotos

Las de `public/img/` son **temporales**, recortadas de las capturas del diseño. Reemplázalas por tus fotos finales **con el mismo nombre**.

| Archivo | Dónde |
|---|---|
| `hero-decora.jpg` | Hero de inicio |
| `gala.jpg`, `strata.jpg`, `atlas.jpg`, `decora.jpg`, `mini-gala.jpg`, `stand.jpg` | Tarjetas del catálogo |
| `gala-1.jpg` … `gala-4.jpg` | Galería de la ficha de Gala (Ambiente, Frente, Acabado, Detalle) |
| `cable-1.jpg` … `cable-3.jpg` | Galería del cable |
| `stand-1.jpg`, `stand-2.jpg` | Galería del Stand |
| `accesorios-hero.jpg` | Banner de Accesorios |
| `nosotros-hero.jpg` | Hero de Nosotros |
| `esencia-hero.jpg`, `esencia-diseno.jpg`, `esencia-espacios.jpg`, `esencia-detalles.jpg` | Sección "Nuestra esencia" |
| `mini-gala-banner.jpg`, `ambiente-jardin.jpg`, `ambiente-terraza.jpg` | Inicio |

### Logos de marcas (Nosotros)

Las marcas se muestran como texto. Si tienes permiso para usar sus logos, guárdalos en `public/brands/` y añade `logo: '/brands/archivo.svg'` en `src/data/company.ts`.

## Pendiente de conectar

- **Formulario de contacto:** `src/pages/contact.tsx` (Formspree, Resend o tu API).
- **Carrito:** `src/context/cart.tsx` guarda los productos en memoria. Falta el checkout.
- **Despliegue con rutas:** en Netlify o Vercel, redirige todas las rutas a `index.html` para que funcionen al recargar.
