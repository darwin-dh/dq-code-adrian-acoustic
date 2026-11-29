import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { CtaBanner } from '@/components/layout/cta-banner';
import { brands, essence, timeline } from '@/data/company';
import { cn } from '@/lib/utils';

export default function AboutPage() {
  return (
    <>
      {/* Historia */}
      <section className="bg-stone-2">
        <div className="container-page grid items-center gap-10 py-10 lg:grid-cols-[0.82fr_1fr] lg:py-6">
          <div>
            <p className="text-[17px] font-semibold tracking-wide text-copper uppercase">Nuestra historia</p>
            <h1 className="mt-3 text-[clamp(42px,4.8vw,64px)]">
              Una historia que empieza con el sonido.
            </h1>
            <p className="mt-5 max-w-[22em] text-[clamp(18px,1.6vw,21px)] leading-relaxed text-foreground">
              En 1973, Humberto Adrian fundó Adrian Cabinets Arts Corp en Nueva York.
            </p>
            <a href="#trayectoria" className="group mt-8 inline-flex items-center gap-2 border-b-2 border-copper pb-1.5 text-[17px] font-medium text-foreground">
              Descubre nuestra trayectoria <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
          <figure>
            <div className="aspect-[536/417] overflow-hidden rounded-xl">
              <img src="/img/nosotros-hero.jpg" alt="Altavoz Decora gris con hortensias en una calle" className="size-full animate-hero-in object-cover" />
            </div>
            <figcaption className="mt-4 flex items-center gap-6 pl-3">
              <span className="text-[clamp(40px,4vw,52px)] font-extrabold tracking-tight text-copper">1973</span>
              <span className="h-10 w-px bg-border" />
              <span className="text-lg text-foreground">El comienzo en Nueva York</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Cronología */}
      <section id="trayectoria" className="container-page py-[clamp(40px,5vw,64px)]">
        <h2 className="text-[clamp(30px,3.6vw,44px)]">De los primeros gabinetes a nuevos proyectos.</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {timeline.map((t) => (
            <li key={t.n}>
              <div className="flex items-center gap-6">
                <span className="text-2xl font-extrabold text-copper">{t.n}</span>
                <span className="h-px flex-1 bg-copper/70" />
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight">{t.title}</h3>
              <p className="mt-1.5 text-[17px]">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Marcas */}
      <section className="bg-stone-2 py-[clamp(40px,5vw,64px)]">
        <div className="container-page">
          <h2 className="text-[clamp(30px,3.6vw,44px)]">Marcas en nuestra trayectoria</h2>
          <p className="mt-2 text-lg">Empresas mencionadas en los proyectos de nuestra historia.</p>
          <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {brands.map((b) => (
              <li key={b.name} className="grid h-[88px] place-items-center rounded-md border border-border bg-white px-4 text-center transition-shadow hover:shadow-md">
                {b.logo ? (
                  <img src={b.logo} alt={b.name} className="max-h-14 max-w-full object-contain" loading="lazy" />
                ) : (
                  <span className="text-[17px] leading-tight font-bold tracking-tight text-foreground/85">{b.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Esencia */}
      <section className="container-page py-[clamp(40px,5vw,64px)]">
        <div className="grid items-center gap-10 lg:grid-cols-[0.75fr_1fr]">
          <div>
            <p className="eyebrow">Nuestra esencia</p>
            <h2 className="mt-3 text-[clamp(34px,3.8vw,52px)]">Donde el sonido encuentra su forma.</h2>
            <p className="mt-4 text-lg text-foreground">Música, diseño y espacios que se sienten propios.</p>
            <p className="mt-3 text-[17px]">
              Una colección de altavoces que invita a integrar la música en la vida cotidiana, con formas y acabados que dialogan con su entorno.
            </p>
            <Link to="/productos" className={cn(buttonVariants(), 'mt-7')}>
              Explorar colección <ArrowRight className="group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="aspect-[931/372] overflow-hidden rounded-lg">
            <img src="/img/esencia-hero.jpg" alt="Mini Gala crema en una sala junto a un sofá y una puerta al jardín" loading="lazy" className="size-full object-cover" />
          </div>
        </div>

        <h2 className="mt-14 border-t border-border pt-8 text-[clamp(30px,3.6vw,44px)]">Tres formas de entender nuestra colección.</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {essence.map((e) => (
            <article key={e.title} className="group overflow-hidden rounded-lg border border-border bg-white">
              <div className="aspect-[460/185] overflow-hidden">
                <img src={e.image} alt={e.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <div className="px-6 py-5">
                <h3 className="text-2xl">{e.title}</h3>
                <p className="mt-2 text-[16px]">{e.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner title="Conoce el diseño que sigue esta historia." action="Explorar productos" to="/productos" tone="dark" />
    </>
  );
}
