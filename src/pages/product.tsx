import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ShoppingBag, Volume2, Weight, Zap } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { QuantityInput } from '@/components/ui/quantity-input';
import { SwatchPicker } from '@/components/ui/swatch-picker';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductGallery } from '@/components/product/product-gallery';
import { CtaBanner } from '@/components/layout/cta-banner';
import { getProduct, isAccessory } from '@/data/products';
import { useCart } from '@/context/cart';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/data/types';
import NotFoundPage from './not-found';

const highlightIcon = { power: Zap, weight: Weight, ways: Volume2 } as const;

export default function ProductPage() {
  const { slug } = useParams();
  const product = getProduct(slug);

  if (!product) return <NotFoundPage />;
  // El Stand vive en el catálogo pero su ficha es la de accesorios
  if (isAccessory(product.slug)) return <Navigate to={`/accesorios/${product.slug}`} replace />;
  // `key` reinicia acabado, cantidad y galería al pasar de un producto a otro
  return <ProductDetail key={product.slug} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [finish, setFinish] = useState(product.finishes?.at(-1)?.name ?? '');

  const gallery = product.gallery ?? [{ src: product.image, alt: product.alt }];
  const canBuy = product.price !== undefined && !product.comingSoon;

  return (
    <>
      <div className="container-page flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: 'Productos', to: '/productos' }, { label: product.name }]} />
        <Link to="/productos" className="inline-flex items-center gap-1 text-[15px] font-medium text-copper hover:text-copper-dark">
          <ChevronLeft className="size-4" /> Volver al catálogo
        </Link>
      </div>

      <section className="container-page grid gap-10 pt-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <ProductGallery images={gallery} showLabels />

        <div className="lg:pt-2">
          <p className="text-[17px] font-semibold tracking-wide text-copper uppercase">{product.category}</p>
          <h1 className="mt-2 text-[clamp(48px,5vw,64px)]">{product.name}</h1>
          {product.tagline && <p className="mt-2 text-xl text-text">{product.tagline}</p>}
          {product.price !== undefined && (
            <p className="mt-6 text-[clamp(36px,3.6vw,44px)] font-extrabold tracking-[-0.03em] text-foreground">
              {formatPrice(product.price)}
            </p>
          )}
          <p className="mt-3 max-w-[46ch] text-[17px]">{product.summary ?? product.description}</p>

          {product.highlights && (
            <ul className="mt-6 grid grid-cols-3 gap-3 border-b border-border pb-6">
              {product.highlights.map((h) => {
                const Icon = highlightIcon[h.icon];
                return (
                  <li key={h.label} className="flex h-12 items-center justify-center gap-3 rounded-md border border-border bg-stone-2 text-[17px] font-semibold text-foreground">
                    <Icon className="size-5 text-copper" strokeWidth={1.8} /> {h.label}
                  </li>
                );
              })}
            </ul>
          )}

          {product.finishes && (
            <div className="mt-6">
              <p className="mb-3 text-[17px] text-foreground">
                <span className="font-bold">Acabado:</span> {finish}
              </p>
              <SwatchPicker finishes={product.finishes} value={finish} onChange={setFinish} showLabels />
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-5">
            <QuantityInput value={qty} onChange={setQty} />
            <Button
              size="lg"
              className="min-w-[200px] flex-1 text-lg"
              disabled={!canBuy}
              onClick={() =>
                add({ id: finish ? `${product.slug}-${finish}` : product.slug, name: product.name, option: finish || undefined, price: product.price!, qty })
              }
            >
              <ShoppingBag className="!size-5" /> Añadir al carrito
            </Button>
          </div>
          <Link to="/contacto" className="group mt-6 inline-flex items-center gap-2 text-[17px] font-bold text-copper hover:text-copper-dark">
            Consultar compatibilidad <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">Precio y especificaciones según la ficha proporcionada.</p>
        </div>
      </section>

      <section className="container-page pt-12">
        <Tabs defaultValue={product.specs ? 'specs' : 'description'}>
          <TabsList>
            <TabsTrigger value="description">Descripción</TabsTrigger>
            <TabsTrigger value="specs">Especificaciones</TabsTrigger>
            <TabsTrigger value="details">Detalles del producto</TabsTrigger>
          </TabsList>

          <div className="mt-8 overflow-hidden rounded-lg border border-border bg-white">
            <TabsContent value="specs" className="grid lg:grid-cols-[42%_1fr]">
              <DetailIntro title={product.detail?.title ?? `Conoce ${product.name} en detalle`} text={product.detail?.text ?? product.description} />
              <div className="p-[clamp(20px,3vw,36px)]">
                {product.specs ? (
                  <dl className="divide-y divide-border">
                    {product.specs.map((s) => (
                      <div key={s.label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 py-2.5">
                        <dt className="font-bold text-foreground">{s.label}</dt>
                        <dd>{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="py-6 text-muted-foreground">Especificaciones técnicas disponibles bajo consulta.</p>
                )}
              </div>
            </TabsContent>
            <TabsContent value="description" className="grid lg:grid-cols-[42%_1fr]">
              <DetailIntro title={product.name} text={product.tagline ?? product.description} />
              <p className="p-[clamp(20px,3vw,36px)] text-[17px] leading-relaxed">
                {product.description} {product.summary}
              </p>
            </TabsContent>
            <TabsContent value="details" className="grid lg:grid-cols-[42%_1fr]">
              <DetailIntro title="Detalles del producto" text="Información de acabados y disponibilidad." />
              <ul className="list-disc space-y-2 p-[clamp(20px,3vw,36px)] pl-10 text-[17px]">
                {product.finishes && <li>Acabados: {product.finishes.map((f) => f.name).join(', ')}.</li>}
                <li>Categoría: {product.category.toLowerCase()}.</li>
                <li>Consulta tiempos de entrega con nuestro equipo.</li>
              </ul>
            </TabsContent>
          </div>
        </Tabs>
      </section>

      <CtaBanner title={`¿Es ${product.name} el indicado para tu espacio?`} action="Recibir asesoría" to="/contacto" tone="blush" icon />
    </>
  );
}

function DetailIntro({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col justify-center bg-gradient-to-br from-stone-2 to-white p-[clamp(20px,3vw,36px)] lg:border-r lg:border-border">
      <h2 className="text-[clamp(26px,2.6vw,34px)]">{title}</h2>
      <p className="mt-3 text-[17px] leading-relaxed">{text}</p>
    </div>
  );
}
