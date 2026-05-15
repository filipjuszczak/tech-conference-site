'use client';

import {
  useQueryState,
  parseAsArrayOf,
  parseAsString,
  parseAsInteger,
  debounce
} from 'nuqs';
import { Separator } from 'radix-ui';
import { Button } from '../button';

export function Filters({
  totalDays,
  tracks
}: {
  totalDays: number;
  tracks: {
    id: string;
    name: string;
    description: string;
    color: string;
  }[];
}) {
  const [day, setDay] = useQueryState(
    'day',
    parseAsArrayOf(parseAsInteger)
      .withDefault([])
      .withOptions({ shallow: false })
  );
  const [track, setTrack] = useQueryState(
    'track',
    parseAsArrayOf(parseAsString)
      .withDefault([])
      .withOptions({ shallow: false })
  );

  return (
    <div className="flex flex-wrap gap-2.5 items-center">
      <fieldset className="flex flex-wrap gap-2.5 items-center border-0 p-0 m-0 min-w-0">
        <legend className="sr-only">Filter by day</legend>
        {Array.from({ length: totalDays }, (_, index) => (
          <Button
            key={`day-${index + 1}`}
            variant="tab"
            type="button"
            onClick={() => {
              if (day.includes(index + 1)) {
                setDay((prev) => prev.filter((p) => p !== index + 1), {
                  limitUrlUpdates: debounce(500)
                });
              } else {
                setDay((prev) => [...prev, index + 1], {
                  limitUrlUpdates: debounce(500)
                });
              }
            }}
            aria-pressed={day.includes(index + 1)}
          >
            Day {index + 1}
          </Button>
        ))}
      </fieldset>
      <Separator.Root
        orientation="vertical"
        className="w-px h-6 bg-neutral-600"
      />
      <fieldset className="flex flex-wrap gap-2.5 items-center border-0 p-0 m-0 min-w-0">
        <legend className="sr-only">Filter by track</legend>
        {tracks.map((t) => {
          const lowercaseTrackName = t.name.toLowerCase();
          return (
            <Button
              key={t.id}
              variant="filter"
              type="button"
              onClick={() => {
                if (track.includes(lowercaseTrackName)) {
                  setTrack(
                    (prev) => prev.filter((p) => p !== lowercaseTrackName),
                    { limitUrlUpdates: debounce(500) }
                  );
                } else {
                  setTrack((prev) => [...prev, lowercaseTrackName], {
                    limitUrlUpdates: debounce(500)
                  });
                }
              }}
              aria-pressed={track.includes(lowercaseTrackName)}
            >
              {t.name}
            </Button>
          );
        })}
      </fieldset>
      <Button
        variant="destructive"
        type="button"
        aria-label="Clear filters"
        onClick={() => {
          setDay(null);
          setTrack(null);
        }}
      >
        Clear
      </Button>
    </div>
  );
}
