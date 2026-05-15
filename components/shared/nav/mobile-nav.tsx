'use client';

import Image from 'next/image';
import { Dialog } from 'radix-ui';
import { Logo } from '../logo';
import { NavLink } from './nav-link';
import { PAGES } from '@/lib/constants';
import closeIcon from '@/public/svg/icon-cross.svg';

export function MobileNav({ onClose }: { onClose: () => void }) {
  return (
    <>
      <div className="flex flex-none items-center justify-between border-b border-neutral-600 pb-4">
        <Logo onNavigate={onClose} topAnchorId={false} />
        <Dialog.Close asChild>
          <button
            type="button"
            className="grid size-10 place-items-center border border-neutral-100 p-2.5 shadow-neutral-100 outline-none transition-all hover:bg-neutral-900 hover:shadow-[2px_2px_0_0] focus-visible:border-dashed focus-visible:border-green-200 focus-visible:shadow-[2px_2px_0_0] focus-visible:shadow-green-200"
            aria-label="Close navigation"
          >
            <Image src={closeIcon} alt="" />
          </button>
        </Dialog.Close>
      </div>

      <nav className="mt-6 flex-none" aria-label="Primary site navigation">
        <ul className="flex flex-col gap-y-4">
          {PAGES.map((page) => (
            <li key={page.href}>
              <NavLink
                href={page.href}
                onNavigate={onClose}
                className="flex w-full justify-center py-4"
              >
                {page.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
