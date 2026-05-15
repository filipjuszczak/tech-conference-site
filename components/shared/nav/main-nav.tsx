import { NavLink } from './nav-link';

const NAV_LINKS = [
  {
    href: '/',
    label: 'Home'
  },
  {
    href: '/schedule',
    label: 'Schedule'
  },
  {
    href: '/speakers',
    label: 'Speakers'
  }
] as const;

export function MainNav() {
  return (
    <nav className="hidden md:block" aria-label="Primary site navigation">
      <ul className="flex gap-x-4">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <NavLink href={link.href}>{link.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
