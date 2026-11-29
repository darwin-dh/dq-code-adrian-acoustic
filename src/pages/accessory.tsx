import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { OptionGroup } from '@/components/ui/option-group';
import { QuantityInput } from '@/components/ui/quantity-input';
import { ProductGallery } from '@/components/product/product-gallery';
import { CtaBanner } from '@/components/layout/cta-banner';
import { getAccessory } from '@/data/products';
import { useCart } from '@/context/cart';
import { cn, formatPrice } from '@/lib/utils';
import type { Accessory } from '@/data/types';
import NotFoundPage from './not-found';

export default function AccessoryPage() {
  const { slug } = useParams();
  const item = getAccessory(slug);
  if (!item) return <NotFoundPage />;
  // `key` reinicia opciones, cantidad y galería al pasar de un accesorio a otro
  return <AccessoryDetail key={item.slug} item={item} />;
}

function AccessoryDetail({ item }: { item: Accessory }) {
  const { add } = useCart();
  const v = item.variants;
  const [length, setLength] = useState(v?.lengths[0] ?? '');
  const [version, setVersion] = useState(v?.versions[0] ?? '');
  const [qty, setQty] = useState(1);

  const price = v ? v.prices[length][version] : item.price;
  const option = v ? `${length} · Versión ${version}` : undefined;
  // Sin `intro` en los datos, el nombre del accesorio es el título de la página
  const NameTag = item.intro ? 'h2' : 'h1';

  return (
    <>
      <div className="container-page pt-6">
        <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: 'Accesorios', to: '/accesorios' }, { label: item.name }]} />
        {item.intro && (
          <>
            <p className="eyebrow mt-6">Accesorios</p>
            <h1 className="mt-1 text-[clamp(40px,4.6vw,60px)]">{item.intro.title}</h1>
            <p className="mt-2 text-xl">{item.intro.text}</p>
          </>
        )}
      </div>

      <section className="container-page grid gap-8 pt-8 lg:grid-cols-[1fr_1fr]">
        <ProductGallery images={item.gallery} aspect="aspect-[536/484]" />

        <div className="self-start rounded-lg border border-input bg-white/60 p-[clamp(20px,2.4vw,28px)]">
          {!item.intro && <p className="eyebrow mb-2">{item.eyebrow}</p>}
          <NameTag className="text-[clamp(30px,3vw,38px)]">{item.name}</NameTag>
          <p className="mt-1 text-[17px]">{item.description}</p>
          {item.tags?.map((t) => (
            <Badge key={t} variant="soft" className="mt-3 px-4 py-1.5 text-[15px] font-medium">
              {t}
            </Badge>
          ))}

          {v && (
            <>
              <h3 className="mt-6 mb-3 text-xl font-bold tracking-tight">1. Longitud</h3>
              <OptionGroup label="Longitud" options={v.lengths} value={length} onChange={setLength} />
              <h3 className="mt-6 mb-3 text-xl font-bold tracking-tight">2. Versión</h3>
              <OptionGroup label="Versión" options={v.versions} value={version} onChange={setVersion} className="max-w-[364px] grid-cols-2" />
              {v.note && <p className="mt-3 text-sm text-muted-foreground italic">{v.note}</p>}
            </>
          )}

          <div className="mt-6 border-t border-border pt-5">
            <p key={price} className="animate-fade-up text-[clamp(36px,3.6vw,44px)] font-extrabold tracking-[-0.03em] text-foreground">
              {formatPrice(price)}
            </p>
            {option && <p className="text-[17px]">{option}</p>}
          </div>

          <p className="mt-5 mb-2 font-semibold text-foreground">Cantidad</p>
          <div className="flex flex-wrap gap-5">
            <QuantityInput value={qty} onChange={setQty} />
            <Button
              size="lg"
              className="min-w-[200px] flex-1 text-lg"
              onClick={() => add({ id: v ? `${item.slug}-${length}-${version}` : item.slug, name: item.name, option, price, qty })}
            >
              <ShoppingBag className="!size-5" /> Añadir al carrito
            </Button>
          </div>
          <Link to="/contacto" className="group mt-5 inline-flex items-center gap-2 text-[17px] font-semibold text-copper underline underline-offset-4 hover:text-copper-dark">
            Consultar compatibilidad <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {v && (
        <section className="container-page pt-12">
          <h2 className="mb-5 text-[clamp(30px,3vw,40px)]">Compara las opciones</h2>
          <div className="overflow-x-auto rounded-md border border-input">
            <table className="w-full min-w-[340px] border-collapse text-[clamp(16px,1.5vw,19px)]">
              <thead className="bg-[#eeeae4]">
                <tr>
                  <th className="px-3 py-3 text-left font-bold text-foreground sm:px-6">Longitud</th>
                  {v.versions.map((ver) => (
                    <th key={ver} className="px-3 py-3 font-bold whitespace-nowrap text-foreground sm:px-6">
                      <span className="max-sm:hidden">Versión </span>
                      {ver}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white">
                {v.lengths.map((len) => (
                  <tr key={len} className="border-t border-input">
                    <th scope="row" className="px-3 py-2.5 text-left font-bold text-foreground sm:px-6">
                      {len}
                    </th>
                    {v.versions.map((ver) => {
                      const selected = len === length && ver === version;
                      return (
                        <td key={ver} className={cn('border-l border-input p-0 text-center tabular-nums', selected && 'bg-copper-soft font-bold text-foreground')}>
                          <button
                            onClick={() => {
                              setLength(len);
                              setVersion(ver);
                            }}
                            aria-label={`Elegir ${len}, versión ${ver}: ${formatPrice(v.prices[len][ver])}`}
                            className="w-full cursor-pointer px-3 py-2.5 transition-colors hover:bg-copper-soft/60 sm:px-6"
                          >
                            {formatPrice(v.prices[len][ver])}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-sm text-muted-foreground italic">Toca un precio para elegir esa combinación.</p>
        </section>
      )}

      {v ? (
        <CtaBanner title="¿Qué opción necesitas?" text="Te ayudamos a elegir la longitud y revisar la compatibilidad." action="Recibir asesoría" to="/contacto" />
      ) : (
        <CtaBanner title="¿Necesitas ayuda para elegir?" action="Recibir asesoría" to="/contacto" />
      )}
    </>
  );
}
