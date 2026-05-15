import Link from 'next/link';
import { format } from 'date-fns';
import { Button } from './button';
import { ArrowRightIcon } from './icons/arrow-right';
import data from '@/lib/data.json';

export function HeroSection() {
  return (
    <section>
      <div className="flex flex-col xl:flex-row gap-6 xl:gap-8">
        <ConferenceInfo data={data.conference} />
        <FeaturedKeynote />
      </div>
    </section>
  );
}

function ConferenceInfo({
  data
}: {
  data: {
    name: string;
    brandCode: string;
    tagline: string;
    startDate: string;
    endDate: string;
    location: {
      venue: string;
      city: string;
      cityAbbreviation: string;
      state: string;
    };
  };
}) {
  const eventLocation = formatEventLocation(data.location);

  return (
    <div className="hero h-55 md:h-90 xl:h-auto flex flex-col justify-between xl:w-[60%] text-preset-1-mobile md:text-preset-1 font-bold text-neutral-900 p-4 md:py-5 md:px-6 xl:px-8">
      <h1>{data.tagline}</h1>
      <div className="text-preset-6 font-mono font-normal uppercase pt-4 border-t-2 border-neutral-900 flex justify-between items-center">
        <EventDates startDate={data.startDate} endDate={data.endDate} />
        <address className="not-italic">
          <p>{eventLocation}</p>
        </address>
      </div>
    </div>
  );
}

function EventDates({
  startDate,
  endDate
}: {
  startDate: string;
  endDate: string;
}) {
  const eventStartDate = new Date(startDate);
  const eventEndDate = new Date(endDate);
  const sameMonthAndYear =
    eventStartDate.getMonth() === eventEndDate.getMonth() &&
    eventStartDate.getFullYear() === eventEndDate.getFullYear();

  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-0">
      <time dateTime={startDate}>{format(eventStartDate, 'MMM d')}</time>
      <span aria-hidden>-</span>
      <time dateTime={endDate}>
        {sameMonthAndYear
          ? format(eventEndDate, 'd, yyyy')
          : format(eventEndDate, 'MMM d, yyyy')}
      </time>
    </span>
  );
}

function FeaturedKeynote() {
  const conferenceStartDate = new Date(data.conference.startDate);
  const featuredKeynoteSpeaker = data.speakers[0];
  const featuredTalk = data.talks.find(
    (talk) => talk.speakerId === featuredKeynoteSpeaker.id
  )!;
  const featuredKeynoteDate = format(conferenceStartDate, 'MMM dd');
  const { startTime: featuredKeynoteTime, location: featuredKeynoteLocation } =
    featuredTalk;

  return (
    <div className="bg-cyan-100 xl:w-[40%]">
      <div className="py-5 px-4 md:p-6 text-neutral-900 font-mono uppercase">
        <div>
          <h2 className="text-preset-6 pb-4 font-normal uppercase">
            <span aria-hidden>{'//'}</span> featured keynote
          </h2>
          <p className="text-preset-2 font-sans font-bold lowercase pb-2">
            {featuredKeynoteSpeaker.name}
          </p>
          <div className="text-preset-6 text-neutral-600 pb-8 md:pb-16">
            <p>{featuredKeynoteSpeaker.role}</p>
            <p>@{featuredKeynoteSpeaker.company}</p>
          </div>
          <div className="space-y-2 pb-6 md:pb-11">
            <p className="text-preset-5 font-bold">{featuredTalk?.title}</p>
            <p className="text-neutral-600">
              {featuredKeynoteDate} / {featuredKeynoteTime} /{' '}
              {featuredKeynoteLocation}
            </p>
          </div>
          <Button
            variant="light"
            className="w-full md:w-auto shadow-neutral-900"
            asChild
          >
            <Link href="/schedule">
              View talk <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </div>
      {/* TODO: add photo */}
    </div>
  );
}

function formatEventLocation({
  cityAbbreviation,
  venue
}: {
  cityAbbreviation: string;
  venue: string;
}) {
  return `${venue}, ${cityAbbreviation}`;
}
