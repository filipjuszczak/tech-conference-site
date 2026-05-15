import Link from 'next/link';
import { Highlight } from './highlight';
import { Button } from './button';
import data from '@/lib/data.json';

export function ScheduleHighlights() {
  const highlights = data.talks.filter((t) => t.highlighted);

  return (
    <section className="flex flex-col">
      <h2 className="text-preset-6 font-mono font-extrabold uppercase text-green-200 mb-6">
        <span aria-hidden>{'//'}</span> schedule_highlights
      </h2>
      <ul className="space-y-4 mb-12">
        {highlights.map((h) => {
          const track = data.tracks.find((t) => t.id === h.trackId)!;
          const speaker = data.speakers.find((s) => s.id === h.speakerId)!;
          return (
            <Highlight
              key={h.id}
              track={track}
              title={h.title}
              speaker={speaker}
              description={h.description}
              location={h.location}
              day={h.day}
              startTime={h.startTime}
              endTime={h.endTime}
            />
          );
        })}
      </ul>
      <Button className="self-center" asChild>
        <Link href="/schedule">View full schedule</Link>
      </Button>
    </section>
  );
}
