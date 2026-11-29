import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Catalog } from '@/components/product/catalog';
import { CtaBanner } from '@/components/layout/cta-banner';

export default function ProductsPage() {
  return (
    <>
      <div className="container-page pt-6">
        <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: 'Productos' }]} />
        <p className="eyebrow mt-6">Colección</p>
        <h1 className="mt-2 text-[clamp(40px,4.6vw,64px)]">Nuestros altavoces.</h1>
        <p className="mt-3 max-w-[46ch] text-lg">Piezas de diseño para jardín, terraza e interior. Elige la tuya.</p>
      </div>
      <Catalog title="Todos los modelos" />
      <CtaBanner title="¿No sabes cuál elegir?" text="Te ayudamos según tu espacio y tu equipo." action="Recibir asesoría" to="/contacto" />
    </>
  );
}
