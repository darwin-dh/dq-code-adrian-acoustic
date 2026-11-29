import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { LineCaption } from '@/components/ui/line-caption';
import { SwatchPicker } from '@/components/ui/swatch-picker';
import { Catalog } from '@/components/product/catalog';
import { getProduct } from '@/data/products';
import { cn } from '@/lib/utils';

const scenes = [
  { src: '/img/ambiente-jardin.jpg', alt: 'Altavoces Strata entre plantas de un jardín', label: 'En el jardín' },
  { src: '/img/ambiente-terraza.jpg', alt: 'Altavoz Decora en una terraza con sofá y vista', label: 'En la terraza' },
];

export default function HomePage() {
  const miniGala = getProduct('mini-gala')!;
  const [finish, setFinish] = useState('Crema');

  return (
    <>
      {/* Hero */}
      <section className="grid min-h-[clamp(480px,40vw,600px)] md:grid-cols-[40.3%_1fr]">
        <div className="flex flex-col justify-center bg-stone px-[max(4.5vw,16px)] py-11 md:py-12 md:pr-[clamp(24px,4vw,64px)] md:pl-[max(4.5vw,calc((100vw-1240px)/2))]">
          <p className="eyebrow">Sonido y diseño</p>
          <h1 className="mt-5 mb-6 text-[clamp(44px,4.9vw,72px)]">
            Tu música.
            <br />
            Tu espacio.
            <br />
            Tu estilo.
          </h1>
          <p className="max-w-[22em] text-[clamp(16px,1.35vw,19px)] leading-relaxed">
            Descubre altavoces que integran diseño y naturaleza en tu entorno.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/productos" className={cn(buttonVariants(), 'max-sm:w-full')}>
              Explorar colección <ArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/productos/decora" className={cn(buttonVariants({ variant: 'outline' }), 'max-sm:w-full')}>
              Conoce Decora <ArrowRight className="group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
        <figure className="relative aspect-[529/310] overflow-hidden max-md:order-first md:aspect-auto">
          <img
            src="/img/hero-decora.jpg"
            alt="Tres altavoces Decora en blanco, gris y negro con flores, en una terraza"
            className="size-full animate-hero-in object-cover"
          />
          <figcaption className="absolute right-3.5 bottom-3.5 rounded-md bg-white/90 px-3 py-1.5 md:right-10 md:bottom-7 md:bg-transparent md:p-0">
            <LineCaption>Decora · Diseño para tus espacios</LineCaption>
          </figcaption>
        </figure>
      </section>

      <Catalog />

      {/* Mini Gala */}
      <section className="bg-charcoal pb-11 text-on-dark md:py-7" aria-labelledby="mg-title">
        <div className="mx-auto grid items-center gap-7 md:container-page md:grid-cols-[48%_1fr] md:gap-[clamp(32px,7vw,100px)]">
          <figure className="aspect-[421/256] overflow-hidden md:rounded-sm">
            <img src="/img/mini-gala-banner.jpg" alt="Mini Gala color crema con una maceta de flores" loading="lazy" className="size-full object-cover" />
          </figure>
          <div className="px-[max(4.5vw,16px)] md:px-0">
            <p className="eyebrow">Mini Gala</p>
            <h2 id="mg-title" className="mt-3 mb-3.5 text-[clamp(32px,3.4vw,48px)] text-white">
              Un detalle que
              <br />
              transforma tu espacio.
            </h2>
            <p className="text-[17px] text-on-dark-muted">Explora sus acabados y encuentra el que va contigo.</p>
            <p className="mt-7 mb-3.5 text-sm font-semibold">
              Acabados de referencia <span className="font-medium text-on-dark-subtle">· {finish}</span>
            </p>
            <SwatchPicker finishes={miniGala.finishes!} value={finish} onChange={setFinish} tone="dark" />
            <Link to="/productos/mini-gala" className={cn(buttonVariants({ variant: 'accent' }), 'mt-8')}>
              Ver Mini Gala <ArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ambientes */}
      <section className="container-page pt-10 pb-7">
        <h2 className="mb-6 text-[clamp(32px,3.6vw,52px)]">Así se ve el sonido.</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {scenes.map((s) => (
            <figure key={s.label} className="group">
              <div className="aspect-[16/8] overflow-hidden rounded-sm md:aspect-[402/150]">
                <img src={s.src} alt={s.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <figcaption className="mt-3.5">
                <LineCaption>{s.label}</LineCaption>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
