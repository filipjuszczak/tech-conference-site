import type { Metadata } from 'next';
import { HeroSection } from '@/components/hero-section';
import { Tracks } from '@/components/tracks';
import { SpeakersGrid } from '@/components/speakers-grid';
import { ScheduleHighlights } from '@/components/schedule-highlights';
import data from '@/lib/data.json';

export const metadata: Metadata = {
  title: {
    absolute: 'DevHorizon 2026'
  },
  description:
    'Where code meets the machine - a three-day conference for engineers who build interfaces.'
};

export default async function Page() {
  const featuredSpeakers = data.speakers.filter((speaker) => speaker.featured);

  return (
    <main id="main-content" className="space-y-11.5">
      <HeroSection />
      <Tracks />
      <SpeakersGrid speakers={featuredSpeakers} />
      <ScheduleHighlights />
    </main>
  );
}
