'use client';

import Link from 'next/link';
import Image from 'next/image';
import logo from '@/public/svg/logo.svg';

type LogoProps = {
  onNavigate?: () => void;
  topAnchorId?: string | false;
};

export function Logo({ onNavigate, topAnchorId = 'top' }: LogoProps) {
  return (
    <Link
      href="/"
      {...(topAnchorId !== false ? { id: topAnchorId } : {})}
      className="block focus-visible:outline focus-visible:outline-green-200"
      aria-label="Go to homepage"
      onClick={() => onNavigate?.()}
    >
      <Image src={logo} alt="Tech conference logo" loading="eager" />
    </Link>
  );
}
