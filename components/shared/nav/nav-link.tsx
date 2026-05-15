'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function NavLink({
  href,
  children,
  className,
  onNavigate
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Called after navigation is initiated (e.g. close overlays on mobile). */
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={() => onNavigate?.()}
      className={cn(
        'text-preset-6 font-mono font-medium uppercase text-neutral-100 py-2.5 px-6 shadow-[2px_2px_0_0] shadow-transparent border border-neutral-100 transition-all hover:bg-neutral-900 focus:bg-neutral-900 focus-visible:shadow-[2px_2px_0_0] focus-visible:border-dashed outline-none',
        !isActive && 'hover:shadow-neutral-100',
        isActive &&
          'bg-neutral-900 text-green-200 border-green-200 shadow-green-200',
        className
      )}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </Link>
  );
}
