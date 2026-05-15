import data from '@/lib/data.json';
import { Highlight } from '@/components/highlight';
import { filterTalks } from '@/lib/utils';

export default async function Talks({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { talks, tracks, speakers } = data;
  const filteredTalks = filterTalks(talks, tracks, sp);

  return (
    <ul className="space-y-4">
      {filteredTalks.map((talk) => {
        const track = tracks.find((t) => t.id === talk.trackId)!;
        const speaker = speakers.find((s) => s.id === talk.speakerId)!;
        return (
          <Highlight
            key={talk.id}
            track={track}
            title={talk.title}
            speaker={speaker}
            description={talk.description}
            location={talk.location}
            day={talk.day}
            startTime={talk.startTime}
            endTime={talk.endTime}
          />
        );
      })}
    </ul>
  );
}
