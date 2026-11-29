import { Link } from 'react-router-dom';
import { buttonVariants } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <section className="container-page grid min-h-[50vh] place-items-center py-20 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 text-[clamp(36px,4vw,52px)]">Esta página no existe.</h1>
        <p className="mt-3 text-lg">Puede que el enlace haya cambiado.</p>
        <Link to="/productos" className={buttonVariants({ className: 'mt-8' })}>
          Ver la colección
        </Link>
      </div>
    </section>
  );
}
