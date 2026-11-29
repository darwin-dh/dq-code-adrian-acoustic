import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { QuantityInput } from '@/components/ui/quantity-input';
import { useCart } from '@/context/cart';
import { cn, formatPrice } from '@/lib/utils';

interface CartSheetProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Panel lateral del carrito. Usa <dialog> nativo: atrapa el foco, cierra con Escape,
 * deja el resto de la página inerte y devuelve el foco al botón que lo abrió.
 * El checkout aún no existe: el botón final lleva a /contacto.
 */
export function CartSheet({ open, onClose }: CartSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const { items, count, subtotal, setQty, remove } = useCart();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) document.body.style.overflow = '';
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-[420px] bg-background p-0 text-text shadow-2xl backdrop:bg-black/40 open:flex open:animate-fade-up open:flex-col"
    >
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <h2 id="cart-title" className="text-2xl">
          Carrito <span className="text-base font-semibold text-muted-foreground">({count})</span>
        </h2>
        <button
          autoFocus
          onClick={onClose}
          aria-label="Cerrar carrito"
          className="grid size-11 cursor-pointer place-items-center rounded-full text-foreground transition-colors hover:bg-muted"
        >
          <X className="size-5" />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="grid flex-1 place-items-center px-6 text-center">
          <div>
            <ShoppingBag className="mx-auto size-10 text-copper" strokeWidth={1.6} />
            <p className="mt-4 text-lg font-semibold text-foreground">Tu carrito está vacío.</p>
            <Link to="/productos" onClick={onClose} className={cn(buttonVariants(), 'mt-6')}>
              Explorar colección <ArrowRight className="group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
            {items.map((item) => (
              <li key={item.id} className="py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-bold text-foreground">{item.name}</p>
                    {item.option && <p className="text-sm">{item.option}</p>}
                  </div>
                  <p className="font-bold text-foreground tabular-nums">{formatPrice(item.price * item.qty)}</p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <QuantityInput value={item.qty} onChange={(n) => setQty(item.id, n)} />
                  <button
                    onClick={() => remove(item.id)}
                    aria-label={`Quitar ${item.name}${item.option ? ` (${item.option})` : ''}`}
                    className="grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Trash2 className="size-5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="border-t border-border px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-foreground">Subtotal</span>
              <span className="text-2xl font-extrabold tracking-[-0.03em] text-foreground tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <Link to="/contacto" onClick={onClose} className={cn(buttonVariants({ variant: 'accent', size: 'lg' }), 'mt-4 w-full')}>
              Consultar pedido <ArrowRight className="group-hover:translate-x-0.5" />
            </Link>
          </div>
        </>
      )}
    </dialog>
  );
}
