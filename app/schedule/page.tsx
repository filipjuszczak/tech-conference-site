import type { Metadata } from 'next';
import { Suspense } from 'react';
import { differenceInDays } from 'date-fns';
import { Separator } from 'radix-ui';
import { Filters } from '@/components/schedule/filters';
import Talks from '@/components/schedule/talks';
import data from '@/lib/data.json';

export const metadata: Metadata = {
  title: 'Schedule',
  description:
    'Browse DevHorizon sessions by day and track — filter talks across three conference days.'
};

export default async function Page({ searchParams }: PageProps<'/schedule'>) {
  const {
    conference: { startDate, endDate },
    tracks
  } = data;
  const totalDays = calculateTotalEventDays(startDate, endDate);

  return (
    <main id="main-content" className="grow space-y-6">
      <h1 className="text-preset-2 font-bold text-green-200">
        <span aria-hidden>{'//'}</span> schedule
      </h1>
      <Suspense
        fallback={<p className="text-green-200 animate-pulse">Loading...</p>}
      >
        <Filters totalDays={totalDays} tracks={tracks.slice(1)} />
        <Separator.Root className="w-full h-px bg-neutral-600" />
        <Talks searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

function calculateTotalEventDays(startDate: string, endDate: string) {
  return differenceInDays(endDate, startDate) + 1;
}
