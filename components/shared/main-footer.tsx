import Link from 'next/link';
import { Logo } from './logo';
import { formatEventStartDate } from '@/lib/utils';
import { PAGES } from '@/lib/constants';
import data from '@/lib/data.json';

export function MainFooter() {
  return (
    <footer className="text-preset-6 font-mono text-neutral-200 pt-8 md:pt-10 border-t border-neutral-600">
      <div className="flex flex-col xl:flex-row xl:justify-between border-b border-neutral-600">
        <div className="space-y-4 mb-5 md:mb-8">
          <div className="justify-self-start">
            <Logo />
          </div>
          <p className="xl:w-[60%]">
            A three-day conference for engineers who build the interfaces humans
            use every day.
          </p>
        </div>
        <FooterNav />
      </div>
      <Copyright />
    </footer>
  );
}

function FooterNav() {
  return (
    <nav className="flex flex-col md:flex-row md:justify-between gap-8 xl:gap-20 pb-8">
      <FooterSiteNav />
      <TracksNav />
      <ConferenceLocation />
    </nav>
  );
}

function FooterSiteNav() {
  return (
    <div>
      <h3 className="sr-only">Site navigation</h3>
      <p className="text-green-200 uppercase font-medium pb-4" aria-hidden>
        {'//'} navigate
      </p>
      <ul className="space-y-3">
        {PAGES.map((page) => (
          <FooterNavLink key={page.label} href={page.href}>
            {page.label}
          </FooterNavLink>
        ))}
      </ul>
    </div>
  );
}

function TracksNav() {
  const tracks = data.tracks.slice(1).map((t) => t.name);
  return (
    <div>
      <h3 className="sr-only">Conference tracks nav</h3>
      <p className="text-green-200 uppercase font-medium pb-4" aria-hidden>
        {'//'} tracks
      </p>
      <ul className="space-y-3">
        {tracks.map((track) => (
          <FooterNavLink key={track} href={`/schedule?track=${track}`}>
            {track}
          </FooterNavLink>
        ))}
      </ul>
    </div>
  );
}

function FooterNavLink({
  href,
  children
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="transition-colors hover:text-neutral-100 focus-visible:outline focus-visible:outline-green-200 focus-visible:text-neutral-100"
      >
        {children}
      </Link>
    </li>
  );
}

function ConferenceLocation() {
  const { venue, city, state } = data.conference.location;
  const { startDate, endDate } = data.conference;
  const eventDate = formatEventStartDate(startDate, endDate);

  return (
    <div>
      <h3 className="sr-only">Conference location and date</h3>
      <p className="text-green-200 uppercase font-medium pb-4" aria-hidden>
        {'//'} venue
      </p>
      <div>
        <p>{venue}</p>
        <p>
          {city}, {state}
        </p>
        <p>{eventDate}</p>
      </div>
    </div>
  );
}

function Copyright() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex flex-col md:flex-row md:justify-between gap-3 py-5 uppercase">
      <p>&copy; {currentYear} devhorizon. All rights reserved.</p>
      <Link
        href="#top"
        className="group transition-colors hover:text-neutral-100 focus-visible:outline focus-visible:outline-green-200 focus-visible:text-neutral-100"
      >
        Back to top{' '}
        <span className="inline-block group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5 transition-transform">
          ↑
        </span>
      </Link>
    </div>
  );
}
