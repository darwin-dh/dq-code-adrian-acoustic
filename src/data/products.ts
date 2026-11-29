import type { Accessory, Finish, Product } from './types';

// Para cambiar una foto, reemplaza el archivo en /public/img con el mismo nombre.

const standardFinishes: Finish[] = [
  { name: 'Blanco', color: '#ffffff' },
  { name: 'Negro', color: '#111111' },
  { name: 'Gris', color: '#a9adb2' },
];

const stand: Accessory = {
  slug: 'stand',
  name: 'Stand',
  eyebrow: 'Soporte para altavoz',
  description: 'Un complemento para integrar tu altavoz en el espacio.',
  price: 499.99,
  gallery: [
    { src: '/img/stand-1.jpg', alt: 'Dos soportes Stand negros' },
    { src: '/img/stand-2.jpg', alt: 'Soporte Stand de perfil' },
  ],
  compatibility: 'Consulta el modelo de tu altavoz',
};

export const products: Product[] = [
  {
    slug: 'gala',
    name: 'Gala',
    category: 'Altavoz de exterior',
    description: 'Elegancia ligera con gran presencia sonora para espacios exteriores.',
    tagline: 'Diseño que integra música y naturaleza.',
    summary: 'Altavoz de dos vías con emisión hacia abajo y dispersión horizontal de 360°.',
    price: 1200,
    image: '/img/gala.jpg',
    alt: 'Altavoz Gala con flores en un jardín',
    gallery: [
      { src: '/img/gala-1.jpg', alt: 'Gala gris con flores frente a un seto', label: 'Ambiente' },
      { src: '/img/gala-2.jpg', alt: 'Gala de frente sobre fondo claro', label: 'Frente' },
      { src: '/img/gala-3.jpg', alt: 'Detalle del acabado gris de Gala', label: 'Acabado' },
      { src: '/img/gala-4.jpg', alt: 'Rejilla del altavoz de Gala', label: 'Detalle' },
    ],
    finishes: standardFinishes,
    highlights: [
      { icon: 'power', label: '250 W' },
      { icon: 'weight', label: '32 lb' },
      { icon: 'ways', label: '2 vías' },
    ],
    specs: [
      { label: 'Sistema', value: '2 vías' },
      { label: 'Dispersión horizontal', value: '360°' },
      { label: 'Woofer', value: 'Cono de polipropileno de 6,5 pulgadas' },
      { label: 'Tweeter', value: 'Cúpula de 1 pulgada' },
      { label: 'Potencia indicada', value: '250 W' },
      { label: 'Peso', value: '32 lb' },
    ],
    detail: {
      title: 'Conoce Gala en detalle',
      text: 'Su dispersión horizontal de 360° permite ubicarlo en el centro del área de escucha.',
    },
  },
  {
    slug: 'strata',
    name: 'Strata',
    category: 'Altavoz de exterior',
    description: 'Diseño en teca con líneas de listones que combinan sonido y calidez natural.',
    price: 2950,
    image: '/img/strata.jpg',
    alt: 'Dos altavoces Strata de teca con plantas',
  },
  {
    slug: 'atlas',
    name: 'Atlas',
    category: 'Altavoz de exterior',
    description: 'Volumen moderno y versátil que integra audio y vegetación en un solo elemento.',
    price: 895,
    image: '/img/atlas.jpg',
    alt: 'Altavoces Atlas blanco y negro con flores',
    finishes: standardFinishes,
  },
  {
    slug: 'decora',
    name: 'Decora',
    category: 'Altavoz de exterior',
    description: 'Diseño escultural tipo pedestal que aporta estilo y sonido a tus espacios.',
    price: 995,
    image: '/img/decora.jpg',
    alt: 'Altavoz Decora gris con flores en una terraza',
    finishes: standardFinishes,
  },
  {
    slug: 'mini-gala',
    name: 'Mini Gala',
    category: 'Altavoz de interior',
    description: 'Compacto y con carácter, ideal para espacios más personales.',
    price: 899.99,
    image: '/img/mini-gala.jpg',
    alt: 'Altavoz Mini Gala crema con una maceta encima',
    finishes: [
      { name: 'Blanco', color: '#ffffff' },
      { name: 'Negro', color: '#111111' },
      { name: 'Crema', color: '#f6e3a3' },
    ],
  },
  // Tarjeta del catálogo para el Stand. Precio y nombre salen del accesorio (una sola fuente).
  {
    slug: stand.slug,
    name: stand.name,
    category: 'Accesorio',
    description: 'Base estable y elegante para tu instalación de audio y diseño.',
    price: stand.price,
    image: '/img/stand.jpg',
    alt: 'Soporte Stand negro',
    badge: 'Accesorio',
  },
];

export const accessories: Accessory[] = [
  stand,
  {
    slug: 'cable-para-altavoces',
    name: 'Cable para altavoces',
    eyebrow: 'Cableado',
    intro: {
      title: 'Conecta cada detalle.',
      text: 'Elige la longitud y la versión para tu instalación.',
    },
    description: 'Cable 12 AWG con conectores banana instalados.',
    price: 99,
    tags: ['Uso exterior'],
    gallery: [
      { src: '/img/cable-1.jpg', alt: 'Cable para altavoces enrollado con conectores banana' },
      { src: '/img/cable-2.jpg', alt: 'Conector banana dorado' },
      { src: '/img/cable-3.jpg', alt: 'Detalle del cable transparente' },
    ],
    variants: {
      lengths: ['25 pies', '50 pies', '75 pies'],
      versions: ['400 W', '800 W'],
      prices: {
        '25 pies': { '400 W': 99, '800 W': 199 },
        '50 pies': { '400 W': 179, '800 W': 289 },
        '75 pies': { '400 W': 260, '800 W': 379 },
      },
      note: 'Denominaciones del catálogo original.',
    },
  },
];

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug);
export const getAccessory = (slug?: string) => accessories.find((a) => a.slug === slug);

/** Los accesorios que aparecen en el catálogo (Stand) enlazan a su ficha de accesorio. */
export const isAccessory = (slug?: string) => accessories.some((a) => a.slug === slug);
export const productHref = (p: Product) => (isAccessory(p.slug) ? `/accesorios/${p.slug}` : `/productos/${p.slug}`);
