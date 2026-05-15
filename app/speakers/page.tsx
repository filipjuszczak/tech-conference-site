import type { Metadata } from 'next';
import { Separator } from 'radix-ui';
import { SpeakersGrid } from '@/components/speakers-grid';
import data from '@/lib/data.json';

export const metadata: Metadata = {
  title: 'Speakers',
  description:
    'Meet the engineers presenting at DevHorizon — bios and featured talks.'
};

export default async function Page() {
  const { speakers } = data;

  return (
    <main id="main-content" className="space-y-6">
      <h1 className="text-preset-2 font-bold text-green-200">
        <span aria-hidden>{'//'}</span> speakers
      </h1>
      <Separator.Root className="w-full h-px bg-neutral-600" />
      <SpeakersGrid speakers={speakers} hideHeader hideViewAllButton />
    </main>
  );
}
