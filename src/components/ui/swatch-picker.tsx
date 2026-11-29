import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Finish } from '@/data/types';

interface SwatchPickerProps {
  finishes: Finish[];
  value: string;
  onChange: (name: string) => void;
  showLabels?: boolean;
  tone?: 'light' | 'dark';
}

export function SwatchPicker({ finishes, value, onChange, showLabels = false, tone = 'light' }: SwatchPickerProps) {
  return (
    <div role="radiogroup" aria-label="Acabado" className="flex flex-wrap gap-4">
      {finishes.map((f) => {
        const checked = f.name === value;
        return (
          <button
            key={f.name}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={f.name}
            onClick={() => onChange(f.name)}
            className="group flex cursor-pointer flex-col items-center gap-2"
          >
            <span
              style={{ background: f.color }}
              className={cn(
                'grid size-11 place-items-center rounded-full border-2 transition-all group-hover:scale-105',
                tone === 'dark' ? 'border-white/85' : 'border-input',
                checked && (tone === 'dark'
                  ? 'shadow-[0_0_0_3px_#262626,0_0_0_5px_#b4643a]'
                  : 'shadow-[0_0_0_3px_#faf9f7,0_0_0_5px_#b4643a]')
              )}
            >
              {checked && showLabels && <Check className="size-4 text-white drop-shadow" strokeWidth={3} />}
            </span>
            {showLabels && <span className="text-sm text-text">{f.name}</span>}
          </button>
        );
      })}
    </div>
  );
}
