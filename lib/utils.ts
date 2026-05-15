import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatEventStartDate(startDate: string, endDate: string) {
  const eventStartDate = new Date(startDate);
  const eventEndDate = new Date(endDate);
  const startDateDay = eventStartDate.getDate();
  const startDateMonth = format(eventStartDate, 'MMM');
  const startDateYear = eventStartDate.getFullYear();
  const endDateDay = eventEndDate.getDate();
  return `${startDateMonth} ${startDateDay}-${endDateDay}, ${startDateYear}`;
}

export function filterTalks(
  talks: {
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
  }[],
  tracks: {
    id: string;
    name: string;
    description: string;
    color: string;
  }[],
  searchParams: Record<string, string | string[] | undefined>
) {
  const selectedDays = searchParamToInts(searchParams.day);
  const selectedTrackNames = searchParamToStrings(searchParams.track).map((t) =>
    t.toLowerCase()
  );

  const trackIdToLowercaseName = new Map(
    tracks.map((t) => [t.id, t.name.toLowerCase()] as const)
  );

  return talks.filter((talk) => {
    if (selectedDays.length > 0 && !selectedDays.includes(talk.day)) {
      return false;
    }
    if (selectedTrackNames.length > 0) {
      const trackName = trackIdToLowercaseName.get(talk.trackId);
      if (trackName === undefined || !selectedTrackNames.includes(trackName)) {
        return false;
      }
    }
    return true;
  });
}

function searchParamToStrings(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  const parts = Array.isArray(value) ? value : [value];
  return parts.flatMap((p) =>
    p
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  );
}

function searchParamToInts(value: string | string[] | undefined): number[] {
  return searchParamToStrings(value)
    .map((s) => Number.parseInt(s, 10))
    .filter((n) => !Number.isNaN(n));
}
