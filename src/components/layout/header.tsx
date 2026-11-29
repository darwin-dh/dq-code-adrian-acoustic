import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/cart';
import { cn } from '@/lib/utils';
import { CartSheet } from './cart-sheet';

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/productos', label: 'Productos' },
  { to: '/accesorios', label: 'Accesorios' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
];

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const goSearch = () => navigate('/productos?buscar=1');

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="container-page flex h-[76px] items-center gap-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 text-[17px] font-extrabold tracking-[-0.03em] text-foreground sm:gap-3 sm:text-[21px]">
          <img src="/img/logo.png" alt="" width={38} height={38} className="size-8 sm:size-[38px]" />
          Adrian Acoustics
        </Link>

        <nav
          id="main-nav"
          aria-label="Principal"
          className={cn(
            'mx-auto flex gap-1',
            'max-lg:absolute max-lg:inset-x-0 max-lg:top-[76px] max-lg:m-0 max-lg:flex-col max-lg:gap-0 max-lg:border-b max-lg:border-border max-lg:bg-white max-lg:px-[max(4.5vw,16px)] max-lg:pt-2 max-lg:pb-4 max-lg:transition-[clip-path,visibility] max-lg:duration-300',
            // `invisible` saca los enlaces del orden de tabulación y de los lectores de pantalla cuando el menú está cerrado
            open ? 'max-lg:visible max-lg:[clip-path:inset(0)]' : 'max-lg:invisible max-lg:[clip-path:inset(0_0_100%_0)]'
          )}
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                cn(
                  'relative px-4 py-2.5 text-[15px] font-medium text-foreground transition-colors hover:text-copper',
                  "after:absolute after:inset-x-4 after:bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:bg-copper after:transition-transform after:content-[''] hover:after:scale-x-100",
                  'max-lg:border-b max-lg:border-border max-lg:px-0 max-lg:py-3.5 max-lg:after:hidden',
                  isActive && 'font-semibold text-copper after:scale-x-100'
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center sm:gap-1 lg:ml-0">
          <span aria-hidden="true" className="mr-3 hidden h-6 w-px bg-border lg:block" />
          <button
            onClick={goSearch}
            aria-label="Buscar modelo"
            className="grid size-11 cursor-pointer place-items-center rounded-full text-foreground transition-colors hover:bg-muted"
          >
            <Search className="size-5" />
          </button>
          <button
            onClick={() => setCartOpen(true)}
            aria-haspopup="dialog"
            aria-label={`Carrito, ${count} ${count === 1 ? 'producto' : 'productos'}`}
            className="relative grid size-11 cursor-pointer place-items-center rounded-full text-foreground transition-colors hover:bg-muted"
          >
            <ShoppingBag className="size-[22px]" />
            {count > 0 && (
              <span
                key={count}
                aria-hidden="true"
                className="absolute top-1.5 right-0 grid h-5 min-w-5 animate-fade-up place-items-center rounded-full border-2 border-white bg-copper px-1 text-[11px] font-bold text-white"
              >
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="main-nav"
            className="grid size-11 cursor-pointer place-items-center rounded-full text-foreground hover:bg-muted lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      <CartSheet open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
