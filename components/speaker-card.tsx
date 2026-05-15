'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Dialog, Separator } from 'radix-ui';
import { Highlight } from './highlight';
import closeIcon from '@/public/svg/icon-cross.svg';

const COLORS = [
  'var(--color-cyan-100)',
  'var(--color-red-100)',
  'var(--color-yellow-100)',
  'var(--color-purple-100)',
  'var(--color-blue-100)'
];

export function SpeakerCard({
  speaker,
  talk
}: {
  speaker: {
    id: string;
    name: string;
    role: string;
    company: string;
    avatar: string;
    bio: string;
  };
  talk: {
    id: string;
    title: string;
    speakerId: string;
    day: number;
    trackId: string;
    startTime: string;
    endTime: string;
    location: string;
    description: string;
    highlighted: boolean;
    track: {
      id: string;
      name: string;
      description: string;
      color: string;
    };
  };
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const accentColor = accentColorForSpeaker(speaker.id);

  function handleModalOpenChange(open: boolean) {
    setIsModalOpen(open);
  }

  return (
    <li
      className="flex h-full min-h-0 flex-col font-mono bg-neutral-800 border border-neutral-600 shadow-[4px_4px_0_0] shadow-transparent hover:border-neutral-100 hover:shadow-neutral-100 transition-all focus-within:border-neutral-100 focus-within:shadow-neutral-100"
      style={
        { '--color-container-background': accentColor } as React.CSSProperties
      }
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <Dialog.Root
          open={isModalOpen}
          onOpenChange={handleModalOpenChange}
          modal={true}
        >
          <Dialog.Trigger asChild>
            <button
              type="button"
              className="group relative flex flex-1 flex-col text-left outline-none"
            >
              <div className="featured-speaker-img-container relative h-[250px]">
                <Image
                  src={speaker.avatar}
                  alt={`${speaker.name}'s portrait`}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-4 space-y-3 uppercase">
                <div className="pb-4 border-b border-neutral-600">
                  <p className="text-preset-3 font-sans font-semibold lowercase text-neutral-100 pb-1">
                    {speaker.name}
                  </p>
                  <p className="text-preset-6 font-medium text-neutral-200">
                    {speaker.role} @ {speaker.company}
                  </p>
                </div>
                <p className="text-preset-6 font-medium text-green-200">
                  {talk.title}
                </p>
              </div>
              <div className="absolute inset-0 flex justify-center items-center text-green-200 transition-colors group-hover:bg-neutral-900/80 group-focus-visible:bg-neutral-900/80">
                <p className="hidden group-hover:block group-focus-visible:block">
                  Click to see more
                </p>
              </div>
            </button>
          </Dialog.Trigger>
          <SpeakerModal speaker={speaker} talk={talk} color={accentColor} />
        </Dialog.Root>
      </div>
    </li>
  );
}

function SpeakerModal({
  speaker,
  talk,
  color
}: {
  speaker: {
    id: string;
    name: string;
    role: string;
    company: string;
    avatar: string;
    bio: string;
  };
  talk: {
    id: string;
    title: string;
    speakerId: string;
    day: number;
    trackId: string;
    startTime: string;
    endTime: string;
    location: string;
    description: string;
    highlighted: boolean;
    track: {
      id: string;
      name: string;
      description: string;
      color: string;
    };
  };
  color: string;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 bg-neutral-900/80" />
      <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-1rem)] max-w-200 px-4 py-5 md:px-6 md:py-8 lg:p-10 bg-neutral-900 outline-none border border-neutral-500">
        <Dialog.Title className="sr-only">
          {speaker.name}&apos;s bio
        </Dialog.Title>
        <Dialog.Description className="sr-only">
          {talk.title}. Day {talk.day}. {talk.startTime} to {talk.endTime}.{' '}
          {talk.location}.
        </Dialog.Description>
        <Dialog.Close asChild>
          <button
            type="button"
            className="absolute top-5 right-5 size-10 flex justify-center items-center border border-neutral-100 outline-none transition-all shadow-[2px_2px_0_0] shadow-transparent hover:shadow-neutral-200 focus-visible:border-green-200 focus-visible:border-dashed focus-visible:shadow-green-200"
          >
            <span className="sr-only">Close dialog</span>
            <Image src={closeIcon} alt="" />
          </button>
        </Dialog.Close>
        <div className="space-y-4 md:space-y-5 font-mono">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div
              className="featured-speaker-img-container relative w-[150px] h-[120px]"
              style={
                {
                  '--color-container-background': color
                } as React.CSSProperties
              }
            >
              <Image
                src={speaker.avatar}
                alt={`${speaker.name}'s portrait`}
                fill
              />
            </div>
            <div className="space-y-1">
              <p className="text-preset-3 font-sans font-semibold text-neutral-100 lowercase">
                {speaker.name}
              </p>
              <p className="text-preset-6 font-medium uppercase text-neutral-200">
                {speaker.role} @ {speaker.company}
              </p>
            </div>
          </div>
          <Separator.Root className="w-full h-px bg-neutral-600" />
          <p className="text-preset-6 text-neutral-200">{speaker.bio}</p>
          <Separator.Root className="w-full h-px bg-neutral-600" />
          <p className="text-preset-6 font-extrabold uppercase text-green-200">
            <span aria-hidden>{'//'}</span> talk
          </p>
          <Highlight
            track={talk.track}
            title={talk.title}
            speaker={speaker}
            description={talk.description}
            location={talk.location}
            day={talk.day}
            startTime={talk.startTime}
            endTime={talk.endTime}
            hideShowDetailsButton
          />
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

function accentColorForSpeaker(speakerId: string): string {
  let hash = 0;
  for (let i = 0; i < speakerId.length; i++) {
    hash = speakerId.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLORS[Math.abs(hash) % COLORS.length];
}
