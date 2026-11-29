import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Leyenda con la línea de cobre que usa todo el diseño. */
export function LineCaption({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3.5 text-sm font-semibold text-foreground before:h-0.5 before:w-8 before:bg-copper before:content-['']",
        className
      )}
    >
      {children}
    </span>
  );
}
