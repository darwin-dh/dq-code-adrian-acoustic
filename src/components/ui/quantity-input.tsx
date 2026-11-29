import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuantityInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function QuantityInput({ value, onChange, min = 1, max = 99, className }: QuantityInputProps) {
  const set = (n: number) => onChange(Math.min(max, Math.max(min, n)));
  return (
    <div className={cn('inline-flex h-12 items-center rounded-md border-[1.5px] border-input bg-white', className)}>
      <button
        type="button"
        aria-label="Restar uno"
        disabled={value <= min}
        onClick={() => set(value - 1)}
        className="grid h-full w-12 cursor-pointer place-items-center text-foreground disabled:opacity-35"
      >
        <Minus className="size-4" />
      </button>
      <input
        aria-label="Cantidad"
        inputMode="numeric"
        value={value}
        onChange={(e) => set(Number(e.target.value.replace(/\D/g, '')) || min)}
        className="h-full w-10 bg-transparent text-center text-base font-semibold text-foreground outline-none"
      />
      <button
        type="button"
        aria-label="Sumar uno"
        disabled={value >= max}
        onClick={() => set(value + 1)}
        className="grid h-full w-12 cursor-pointer place-items-center text-foreground disabled:opacity-35"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
