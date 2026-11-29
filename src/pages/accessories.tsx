import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { QuantityInput } from '@/components/ui/quantity-input';
import { ProductGallery } from '@/components/product/product-gallery';
import { CtaBanner } from '@/components/layout/cta-banner';
import { accessories } from '@/data/products';
import { useCart } from '@/context/cart';
import { formatPrice } from '@/lib/utils';
import type { Accessory } from '@/data/types';

const steps = ['Identifica tu modelo', 'Consulta la compatibilidad', 'Completa tu espacio'];

export default function AccessoriesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-linear-to-r from-hero-sage via-hero-mist via-45% to-hero-sand">
        <img
          src="/img/accesorios-hero.jpg"
          alt="Mini Gala sobre un soporte Stand en una sala luminosa"
          className="absolute inset-y-0 right-0 h-full w-full object-cover [mask-image:linear-gradient(90deg,transparent_0%,#000_28%)] max-md:opacity-35 md:w-[62%]"
        />
        <div className="container-page relative py-[clamp(40px,5vw,64px)]">
          <p className="eyebrow">Accesorios</p>
          <h1 className="mt-3 text-[clamp(40px,4.6vw,60px)]">
            Cada detalle
            <br />
            tiene su lugar.
          </h1>
          <p className="mt-3 text-lg">Complementa la presentación de tu sistema de sonido.</p>
        </div>
      </section>

      <div className="container-page space-y-8 pt-8">
        {accessories.map((a) => (
          <AccessoryRow key={a.slug} item={a} />
        ))}
      </div>

      <ol className="container-page mt-10 grid gap-6 sm:grid-cols-3 sm:gap-0">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-5 sm:justify-center sm:border-l sm:border-copper/50 sm:first:border-0">
            <span className="text-[38px] font-extrabold tracking-tight text-copper">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-lg font-medium text-foreground">{s}</span>
          </li>
        ))}
      </ol>

      <CtaBanner title="¿Necesitas ayuda para elegir?" action="Recibir asesoría" to="/contacto" />
    </>
  );
}

function AccessoryRow({ item }: { item: Accessory }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const hasVariants = Boolean(item.variants);
  return (
    <article className="grid items-center gap-8 rounded-xl border border-copper-line bg-white/50 p-3 lg:grid-cols-[1.1fr_1fr] lg:pr-8">
      <ProductGallery images={item.gallery} aspect="aspect-[726/330]" />
      <div className="px-3 pb-4 lg:px-0 lg:pb-0">
        <p className="eyebrow">{item.eyebrow}</p>
        <h2 className="mt-2 text-[clamp(36px,3.8vw,52px)]">{item.name}</h2>
        <p className="mt-1 text-[clamp(26px,2.4vw,32px)] font-extrabold tracking-tight text-copper">
          {hasVariants ? `Desde ${formatPrice(item.price)}` : formatPrice(item.price)}
        </p>
        <p className="mt-2 text-lg text-foreground">{item.description}</p>

        <dl className="mt-5 flex border-y border-border py-3 text-[15px]">
          <dt className="pr-5 font-bold text-foreground">Compatibilidad</dt>
          <dd className="border-l border-border pl-5">{item.compatibility ?? 'Revisa las opciones disponibles'}</dd>
        </dl>

        <div className="mt-5 flex flex-wrap gap-5">
          {hasVariants ? (
            <Link to={`/accesorios/${item.slug}`} className={buttonVariants({ size: 'lg', className: 'min-w-[220px] flex-1 text-lg' })}>
              Elegir longitud y versión
              <ArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ) : (
            <>
              <QuantityInput value={qty} onChange={setQty} />
              <Button
                size="lg"
                className="min-w-[200px] flex-1 text-lg"
                onClick={() => add({ id: item.slug, name: item.name, price: item.price, qty })}
              >
                <ShoppingBag className="!size-5" /> Añadir al carrito
              </Button>
            </>
          )}
        </div>
        <Link to="/contacto" className="group mt-4 inline-flex items-center gap-2 border-b border-copper pb-0.5 text-[15px] font-medium text-copper">
          Consultar compatibilidad <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
