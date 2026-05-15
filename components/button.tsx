import { Slot } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex justify-center items-center gap-3 text-preset-5 uppercase font-bold font-mono px-6 py-4 border shadow-[2px_2px_0_0] outline-none transition-all [&_svg]:shrink-0 [&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default:
          'text-neutral-100 bg-neutral-900 border-neutral-100 shadow-neutral-100 hover:text-neutral-900 hover:bg-green-200 hover:shadow-neutral-600 hover:border-green-200 focus-visible:border-dashed focus-visible:border-green-200 focus-visible:shadow-green-200 [&_svg]:fill-neutral-100 [&_svg]:transition-colors hover:[&_svg]:fill-neutral-900',
        light:
          'text-neutral-900 bg-cyan-100 border-neutral-900 shadow-transparent hover:text-neutral-100 hover:bg-neutral-900 hover:border-neutral-600 hover:shadow-neutral-600 focus-visible:border-neutral-600 focus-visible:border-dashed focus-visible:shadow-neutral-600 [&_svg]:fill-neutral-900 [&_svg]:transition-colors hover:[&_svg]:fill-neutral-100',
        tab: 'px-4 py-2 text-preset-6 text-neutral-100 font-medium shadow-transparent hover:text-green-200 hover:bg-neutral-900 hover:shadow-green-200 aria-pressed:bg-green-200 aria-pressed:text-neutral-900 focus-visible:border-dashed focus-visible:border-green-200 focus-visible:shadow-green-200',
        filter:
          'px-4 py-2 text-preset-6 text-neutral-100 font-medium shadow-transparent border-neutral-500 rounded-full hover:border-green-200 hover:text-green-200 hover:shadow-green-200 aria-pressed:bg-green-200 aria-pressed:text-neutral-900 focus-visible:border-dashed focus-visible:border-green-200 focus-visible:shadow-green-200 focus-visible:text-green-200',
        toggle:
          'px-4 py-2 text-preset-6 text-green-200 font-medium border-dashed rounded-full shadow-transparent hover:shadow-green-200 focus-visible:border-solid focus-visible:shadow-green-200 aria-pressed:bg-green-200 aria-pressed:text-neutral-900 aria-pressed:border-solid',
        destructive:
          'px-4 py-2 text-preset-6 text-red-300 rounded-full shadow-transparent hover:shadow-red-300 focus-visible:border-dashed focus-visible:shadow-red-300'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
);

export function Button({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Component = asChild ? Slot.Root : 'button';
  return (
    <Component
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}
