'use client';

import { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { Dialog } from 'radix-ui';
import { MobileNav } from './nav/mobile-nav';
import { cn } from '@/lib/utils';
import menuIcon from '@/public/svg/icon-menu.svg';
import closeIcon from '@/public/svg/icon-cross.svg';

const noopSubscribe = () => () => {};

function getPortalElement(): HTMLElement | null {
  return document.getElementById('portal');
}

export function NavButton() {
  const [open, setOpen] = useState(false);
  const portalRoot = useSyncExternalStore(
    noopSubscribe,
    getPortalElement,
    () => null
  );

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="size-10 p-2.5 grid grid-cols-1 border border-neutral-100 shadow-neutral-100 outline-none transition-all hover:bg-neutral-900 hover:shadow-[2px_2px_0_0] focus-visible:shadow-[2px_2px_0_0] focus-visible:border-dashed focus-visible:border-green-200 focus-visible:shadow-green-200 md:hidden"
          aria-controls="mobile-nav"
          aria-expanded={open}
          aria-haspopup="dialog"
        >
          <span className="sr-only">{open ? 'Close' : 'Open'} navigation</span>
          <div
            className={cn(
              'row-start-1 row-end-1 col-start-1 col-end-1 opacity-100 transition-opacity',
              open && 'opacity-0'
            )}
          >
            <Image src={menuIcon} alt="" aria-hidden />
          </div>
          <div
            className={cn(
              'row-start-1 row-end-1 col-start-1 col-end-1 opacity-0 transition-opacity',
              open && 'opacity-100'
            )}
          >
            <Image src={closeIcon} alt="" aria-hidden />
          </div>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal {...(portalRoot ? { container: portalRoot } : {})}>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background" />
        <Dialog.Content
          id="mobile-nav"
          className="fixed inset-0 z-51 flex flex-col bg-background px-4 pb-8 pt-4 outline-none focus:outline-none"
        >
          <Dialog.Title className="sr-only">Main menu</Dialog.Title>
          <Dialog.Description className="sr-only">
            Primary navigation for the conference site
          </Dialog.Description>
          <MobileNav onClose={() => setOpen(false)} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
