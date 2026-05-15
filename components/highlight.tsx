'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Collapsible } from 'radix-ui';
import { Separator } from 'radix-ui';
import plusIcon from '@/public/svg/icon-plus.svg';
import minusIcon from '@/public/svg/icon-minus.svg';
import barcode from '@/public/svg/pattern-barcode.svg';
import starIcon from '@/public/svg/icon-star-empty.svg';

export function Highlight({
  track,
  title,
  speaker,
  description,
  location,
  day,
  startTime,
  endTime,
  hideShowDetailsButton = false
}: {
  track: {
    name: string;
    color: string;
  };
  title: string;
  speaker: { name: string; company: string };
  description: string;
  location: string;
  day: number;
  startTime: string;
  endTime: string;
  hideShowDetailsButton?: boolean;
}) {
  const [open, setOpen] = useState(false);

  function handleOpenChange(next: boolean) {
    setOpen(next);
  }

  return (
    <li>
      <Collapsible.Root
        open={open}
        onOpenChange={handleOpenChange}
        className="flex flex-col md:flex-row border border-neutral-600 text-neutral-900"
        style={{ backgroundColor: track.color }}
      >
        <div
          className="py-2 bg-neutral-800 text-preset-6 font-mono font-medium uppercase text-center md:[writing-mode:sideways-lr]"
          style={{ color: track.color }}
        >
          {track.name}
        </div>
        <div className="w-full p-4 space-y-3">
          <div>
            <h3 className="text-preset-2-mobile md:text-preset-2 font-bold lowercase pb-2">
              {title}
            </h3>
            <p className="text-preset-5 font-bold font-mono uppercase">
              {speaker.name}{' '}
              <span className="text-neutral-600 font-normal">
                {'//'} {speaker.company}
              </span>
            </p>
          </div>
          {open && <Separator.Root className="w-full h-px bg-neutral-600" />}
          <Collapsible.Content className="space-y-3 font-mono">
            <p className="text-balance">{description}</p>
            <p className="uppercase font-medium">Location: {location}</p>
          </Collapsible.Content>
          {!hideShowDetailsButton && (
            <Collapsible.Trigger asChild>
              <button
                type="button"
                className="text-preset-7 font-mono text-neutral-600 uppercase flex items-center gap-2 cursor-pointer border-none bg-transparent p-0 text-left outline-none transition-colors hover:text-neutral-900 focus-visible:text-neutral-900 focus-visible:underline"
              >
                <Image src={open ? minusIcon : plusIcon} alt="" aria-hidden />{' '}
                {open ? 'hide' : 'show'} details
              </button>
            </Collapsible.Trigger>
          )}
        </div>
        <div className="flex md:flex-col justify-between md:justify-center md:items-center gap-2 py-2.5 px-4 border-t md:border-l md:border-t-0 border-dashed border-neutral-900 text-neutral-900">
          <div className="text-center">
            <div className="text-preset-4 font-bold">{startTime}</div>
            <div className="text-preset-7 font-mono">{endTime}</div>
          </div>
          <Image src={barcode} alt="" />
          <div className="md:hidden flex justify-center items-center text-preset-7 text-neutral-900 font-mono uppercase">
            day {day}
          </div>
          <div className="hidden md:flex size-8 rounded-full justify-center items-center bg-neutral-900">
            <Image src={starIcon} alt="" />
          </div>
        </div>
      </Collapsible.Root>
    </li>
  );
}
