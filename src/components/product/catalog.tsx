import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from './product-card';
import { cn } from '@/lib/utils';

const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function Catalog({ title = 'Encuentra tu próximo altavoz.' }: { title?: string }) {
  const [filter, setFilter] = useState('todos');
  const [query, setQuery] = useState('');
  const [params] = useSearchParams();
  const searchRef = useRef<HTMLInputElement>(null);

  // La lupa del header abre /productos?buscar=1 y enfoca el buscador
  useEffect(() => {
    if (params.get('buscar')) searchRef.current?.focus();
  }, [params]);

  const visible = useMemo(() => {
    const q = normalize(query.trim());
    return products.filter((p) => (filter === 'todos' || p.slug === filter) && (!q || normalize(p.name).includes(q)));
  }, [filter, query]);

  const pills = [{ slug: 'todos', name: 'Todos' }, ...products];

  return (
    <section className="py-8 pb-14" id="productos">
      <div className="container-page">
        <div
          role="group"
          aria-label="Filtrar por modelo"
          className="no-scrollbar -mx-[max(4.5vw,16px)] flex gap-3 overflow-x-auto px-[max(4.5vw,16px)] py-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {pills.map((p) => (
            <button
              key={p.slug}
              aria-pressed={filter === p.slug}
              onClick={() => setFilter(p.slug)}
              className={cn(
                'h-11 shrink-0 cursor-pointer rounded-full px-6 text-[15px] font-semibold transition-colors sm:min-w-[116px]',
                filter === p.slug ? 'bg-copper text-white' : 'bg-pill text-foreground hover:bg-pill-hover'
              )}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="mt-12 mb-8 flex flex-wrap items-center justify-between gap-5">
          <h2 className="text-[clamp(32px,3.6vw,52px)]">{title}</h2>
          <label className="flex h-[46px] w-full items-center gap-2.5 rounded-full border-[1.5px] border-border bg-white px-[18px] text-muted-foreground transition-colors focus-within:border-copper sm:w-[330px]">
            <Search className="size-4" />
            <span className="sr-only">Buscar modelo</span>
            <input
              ref={searchRef}
              type="search"
              placeholder="Buscar modelo"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
            />
          </label>
        </div>

        {visible.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-muted-foreground">
            No encontramos “{query}”.{' '}
            <button
              className="cursor-pointer font-bold text-copper underline"
              onClick={() => {
                setQuery('');
                setFilter('todos');
              }}
            >
              Ver todos los modelos
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
