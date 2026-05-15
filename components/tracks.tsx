import Link from 'next/link';
import data from '@/lib/data.json';

export function Tracks() {
  return (
    <section className="space-y-5">
      <h2 className="text-preset-6 font-mono font-bold text-green-200 uppercase">
        <span aria-hidden>{'//'}</span> tracks
      </h2>
      <ul className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
        {data.tracks.slice(1).map((track) => (
          <TrackCard
            key={track.id}
            name={track.name}
            description={track.description}
            color={track.color}
          />
        ))}
      </ul>
    </section>
  );
}

function TrackCard({
  name,
  description,
  color
}: {
  name: string;
  description: string;
  color: string;
}) {
  return (
    <li className="h-full min-h-0">
      <Link
        href={`/schedule`}
        className="flex h-full min-h-0 flex-col gap-1.5 px-5 py-4 border border-neutral-200 hover:border-green-200 shadow-[2px_2px_0_0] shadow-neutral-100 hover:shadow-green-200 focus-visible:border-dashed focus-visible:border-green-200 focus-visible:shadow-green-200 outline-none transition-all"
      >
        <p className="text-preset-3 font-semibold lowercase" style={{ color }}>
          {name}
        </p>
        <p className="text-preset-6 font-mono font-medium uppercase text-pretty text-neutral-200">
          {description}
        </p>
      </Link>
    </li>
  );
}
