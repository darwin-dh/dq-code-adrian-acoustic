import { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import type { ProductImage } from '@/data/types';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  images: ProductImage[];
  showLabels?: boolean;
  aspect?: string;
}

export function ProductGallery({ images, showLabels = false, aspect = 'aspect-[536/484]' }: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const current = images[index];

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [zoom]);

  return (
    <div>
      <div className={cn('relative overflow-hidden rounded-lg bg-muted', aspect)}>
        <img key={current.src} src={current.src} alt={current.alt} className="size-full animate-fade-up object-cover" />
        <button
          onClick={() => setZoom(true)}
          aria-label="Ampliar imagen"
          className="absolute top-4 right-4 grid size-10 cursor-pointer place-items-center rounded-md bg-white/95 text-foreground shadow-sm transition-transform hover:scale-105"
        >
          <ZoomIn className="size-5" />
        </button>
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3 sm:gap-4">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setIndex(i)}
              aria-label={`Ver imagen ${i + 1}${img.label ? `: ${img.label}` : ''}`}
              aria-current={i === index}
              className="group w-[min(152px,calc((100%-36px)/4))] shrink-0 cursor-pointer text-center"
            >
              <span
                className={cn(
                  'block aspect-[150/105] overflow-hidden rounded-md border-2 transition-colors',
                  i === index ? 'border-copper' : 'border-transparent group-hover:border-border'
                )}
              >
                <img src={img.src} alt="" className="size-full object-cover" />
              </span>
              {showLabels && img.label && <span className="mt-2 block text-sm text-foreground">{img.label}</span>}
            </button>
          ))}
        </div>
      )}

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={() => setZoom(false)}
          className="fixed inset-0 z-[70] grid animate-fade-up place-items-center bg-black/85 p-6"
        >
          <img src={current.src} alt={current.alt} className="max-h-[88vh] max-w-full rounded-lg object-contain" />
          <button
            autoFocus
            aria-label="Cerrar"
            className="absolute top-5 right-5 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
