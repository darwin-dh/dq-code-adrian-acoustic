import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/data/types';

export function ProductCard({ product }: { product: Product }) {
  const href = product.slug === 'stand' ? '/accesorios' : `/productos/${product.slug}`;
  return (
    <article className="group flex animate-fade-up flex-col overflow-hidden rounded-md border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(40,30,20,.28)]">
      <Link to={href} className="relative block aspect-[256/183] overflow-hidden bg-muted" tabIndex={-1} aria-hidden="true">
        <img src={product.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        {product.badge && <Badge className="absolute top-3 right-3">{product.badge}</Badge>}
      </Link>
      <div className="flex flex-1 flex-col px-6 pt-4 pb-6">
        <h3 className="text-[26px]">
          <Link to={href} className="transition-colors hover:text-copper">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 mb-4 text-[14.5px] leading-normal">{product.description}</p>
        <Link
          to={href}
          className="mt-auto inline-flex items-center gap-1.5 self-start text-[14.5px] font-bold text-copper transition-colors hover:text-copper-dark"
        >
          Ver detalles
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
