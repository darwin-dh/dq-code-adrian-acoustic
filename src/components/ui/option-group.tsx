import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Grupo de opciones tipo "chip" (longitud, versión...). Funciona como radio. */
interface OptionGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function OptionGroup<T extends string>({ label, options, value, onChange, className }: OptionGroupProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className={cn('grid grid-cols-3 gap-3', className)}>
      {options.map((opt) => {
        const checked = opt === value;
        return (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => onChange(opt)}
            className={cn(
              'relative flex h-12 cursor-pointer items-center justify-center rounded-md border-[1.5px] bg-white text-[17px] font-semibold text-foreground transition-colors',
              checked ? 'border-copper' : 'border-input hover:border-foreground/40'
            )}
          >
            {opt}
            {checked && (
              <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-copper text-white ring-2 ring-white sm:top-auto sm:right-3 sm:ring-0">
                <Check className="size-3" strokeWidth={3} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
