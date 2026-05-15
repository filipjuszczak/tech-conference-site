import { Logo } from './logo';
import { NavButton } from './menu-button';
import { MainNav } from './nav/main-nav';

export function MainHeader() {
  return (
    <header className="flex justify-between items-center py-4 md:py-6 border-b border-neutral-600">
      <Logo />
      <NavButton />
      <MainNav />
    </header>
  );
}
