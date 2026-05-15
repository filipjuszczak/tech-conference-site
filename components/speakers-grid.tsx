import Link from 'next/link';
import { SpeakerCard } from './speaker-card';
import { Button } from './button';
import data from '@/lib/data.json';

export function SpeakersGrid({
  speakers,
  hideHeader = false,
  hideViewAllButton = false
}: {
  speakers: {
    id: string;
    name: string;
    role: string;
    company: string;
    avatar: string;
    bio: string;
    featured: boolean;
  }[];
  hideHeader?: boolean;
  hideViewAllButton?: boolean;
}) {
  return (
    <section className="flex flex-col">
      {!hideHeader && (
        <h2 className="text-preset-6 font-mono font-bold text-green-200 uppercase pb-6">
          <span aria-hidden>{'//'}</span> featured_speakers
        </h2>
      )}
      <ul className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 xl:gap-6 mb-12">
        {speakers.map((speaker) => {
          const talk = data.talks.find((t) => t.speakerId === speaker.id)!;
          const track = data.tracks.find((t) => t.id === talk.trackId)!;
          return (
            <SpeakerCard
              key={speaker.id}
              speaker={speaker}
              talk={{ ...talk, track }}
            />
          );
        })}
      </ul>
      {!hideViewAllButton && (
        <Button className="self-center" asChild>
          <Link href="/speakers">View all speakers</Link>
        </Button>
      )}
    </section>
  );
}
