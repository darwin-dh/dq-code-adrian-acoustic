import { Link } from 'react-router-dom';

const links = [
  { to: '/productos', label: 'Productos' },
  { to: '/accesorios', label: 'Accesorios' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
];

export function Footer() {
  return (
    <footer className="bg-charcoal-2 text-on-dark">
      <div className="container-page flex min-h-[80px] flex-wrap items-center justify-center gap-y-4 py-5 text-center lg:flex-nowrap lg:text-left">
        <Link
          to="/"
          className="flex items-center gap-3 text-[19px] font-extrabold tracking-[-0.03em] text-white lg:border-r lg:border-on-dark-line lg:pr-11"
        >
          <img src="/img/logo.png" alt="" width={34} height={34} className="size-[34px]" />
          Adrian Acoustics
        </Link>
        <nav
          aria-label="Pie de página"
          className="order-3 flex w-full flex-wrap justify-center gap-x-10 gap-y-2 lg:order-none lg:mx-auto lg:w-auto lg:border-r lg:border-on-dark-line lg:px-11"
        >
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm text-on-dark-muted transition-colors hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="w-full text-[15px] font-medium italic lg:w-auto lg:pl-11">Diseño y música en armonía.</p>
      </div>
    </footer>
  );
}
