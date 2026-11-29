import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Headphones } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CtaBannerProps {
  title: string;
  text?: string;
  action: string;
  to: string;
  tone?: 'stone' | 'blush' | 'dark';
  icon?: boolean;
}

/** Banda final de llamada a la acción ("¿Qué opción necesitas?", etc.). */
export function CtaBanner({ title, text, action, to, tone = 'stone', icon = false }: CtaBannerProps) {
  const dark = tone === 'dark';
  return (
    <section className="container-page py-10">
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-5 rounded-xl px-[clamp(20px,3vw,32px)] py-6',
          tone === 'stone' && 'bg-stone',
          tone === 'blush' && 'bg-copper-soft/70',
          dark && 'relative overflow-hidden bg-charcoal py-10 text-white'
        )}
      >
        <div className="flex items-center gap-5">
          {icon && <Headphones className="size-9 shrink-0 text-copper" strokeWidth={1.6} />}
          <div>
            <h2 className={cn('text-[clamp(22px,2.4vw,30px)]', dark && 'max-w-[16ch] text-[clamp(28px,3.4vw,44px)] text-white')}>
              {title}
            </h2>
            {text && <p className="mt-1 text-[17px] text-text">{text}</p>}
          </div>
        </div>
        <Link to={to} className={cn(buttonVariants({ variant: 'accent', size: dark ? 'lg' : 'default' }), 'relative z-10')}>
          {action}
          {dark ? (
            <ArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          ) : (
            <ArrowRight className="group-hover:translate-x-0.5" />
          )}
        </Link>
        {dark && (
          <svg aria-hidden="true" viewBox="0 0 400 120" className="pointer-events-none absolute right-0 bottom-0 w-[45%] text-copper opacity-40">
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M0 ${110 - i * 6} C 120 ${70 - i * 8}, 260 ${130 - i * 4}, 400 ${40 - i * 6}`} fill="none" stroke="currentColor" strokeWidth="1" />
            ))}
          </svg>
        )}
      </div>
    </section>
  );
}
