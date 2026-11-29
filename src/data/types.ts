export interface Finish {
  name: string;
  color: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  label?: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  /** Texto corto de la tarjeta del catálogo. */
  description: string;
  tagline?: string;
  summary?: string;
  price?: number;
  image: string;
  alt: string;
  gallery?: ProductImage[];
  finishes?: Finish[];
  highlights?: { icon: 'power' | 'weight' | 'ways'; label: string }[];
  specs?: Spec[];
  detail?: { title: string; text: string };
  badge?: string;
  comingSoon?: boolean;
}

export interface Accessory {
  slug: string;
  name: string;
  eyebrow: string;
  /** Encabezado de la ficha (/accesorios/:slug). Si falta, el título de la ficha es el nombre. */
  intro?: { title: string; text: string };
  description: string;
  price: number;
  gallery: ProductImage[];
  tags?: string[];
  /** Precio por combinación de opciones (ej. longitud × versión). */
  variants?: {
    lengths: readonly string[];
    versions: readonly string[];
    prices: Record<string, Record<string, number>>;
    note?: string;
  };
  compatibility?: string;
}
