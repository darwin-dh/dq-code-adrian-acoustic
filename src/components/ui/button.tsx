import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap font-bold tracking-[-0.01em] transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-black',
        accent: 'bg-copper text-white hover:bg-copper-dark',
        outline: 'border-[1.5px] border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-white',
        subtle: 'bg-pill text-foreground hover:bg-pill-hover',
        link: 'h-auto px-0 text-copper underline-offset-4 hover:text-copper-dark hover:underline',
      },
      size: {
        default: 'h-12 rounded-md px-6 text-[15px]',
        sm: 'h-10 rounded-md px-4 text-sm',
        lg: 'h-14 rounded-md px-7 text-base',
        icon: 'size-11 rounded-full',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);
Button.displayName = 'Button';
