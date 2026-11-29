import { useState, type FormEvent } from 'react';
import { Mail, Phone } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { contact } from '@/data/company';
import { products } from '@/data/products';

const field =
  'mt-2 h-12 w-full rounded-md border-[1.5px] border-input bg-white px-4 text-base text-foreground outline-none transition-colors focus:border-copper';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Conecta aquí tu servicio de formularios (Formspree, Resend, tu API...)
    setSent(true);
  };

  return (
    <section className="container-page grid gap-12 pt-6 pb-16 lg:grid-cols-[0.9fr_1fr]">
      <div>
        <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: 'Contacto' }]} />
        <p className="eyebrow mt-8">Asesoría</p>
        <h1 className="mt-3 text-[clamp(40px,4.6vw,60px)]">Hablemos de tu espacio.</h1>
        <p className="mt-4 max-w-[38ch] text-lg">Cuéntanos dónde irá tu altavoz y te recomendamos el modelo, el acabado y los accesorios.</p>
        <a href={contact.phoneHref} className="mt-8 flex items-center gap-4 rounded-lg border border-border bg-white p-5 transition-colors hover:border-copper">
          <span className="grid size-12 place-items-center rounded-full bg-copper-soft text-copper">
            <Phone className="size-5" />
          </span>
          <span>
            <span className="block text-sm text-muted-foreground">Teléfono</span>
            <span className="text-xl font-bold text-foreground">{contact.phone}</span>
          </span>
        </a>
      </div>

      <form onSubmit={onSubmit} className="self-start rounded-xl border border-border bg-white p-[clamp(20px,3vw,32px)]">
        {sent ? (
          <div className="grid min-h-[360px] place-items-center text-center" role="status">
            <div>
              <Mail className="mx-auto size-10 text-copper" />
              <h2 className="mt-4 text-3xl">Mensaje listo</h2>
              <p className="mt-2">Te responderemos pronto.</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="font-semibold text-foreground">
              Nombre
              <input required name="name" autoComplete="name" className={field} />
            </label>
            <label className="font-semibold text-foreground">
              Email
              <input required type="email" name="email" autoComplete="email" className={field} />
            </label>
            <label className="font-semibold text-foreground sm:col-span-2">
              Modelo de interés
              <select name="model" className={field} defaultValue="">
                <option value="">Aún no lo sé</option>
                {products.map((p) => (
                  <option key={p.slug}>{p.name}</option>
                ))}
              </select>
            </label>
            <label className="font-semibold text-foreground sm:col-span-2">
              Mensaje
              <textarea name="message" rows={5} className={`${field} h-auto py-3`} placeholder="Ej.: terraza de 20 m², tengo un receptor Onkyo…" />
            </label>
            <Button variant="accent" size="lg" className="sm:col-span-2">
              Enviar consulta
            </Button>
          </div>
        )}
      </form>
    </section>
  );
}
