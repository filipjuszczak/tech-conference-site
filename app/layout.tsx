import type { Metadata } from 'next';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { MainHeader } from '@/components/shared/main-header';
import { MainFooter } from '@/components/shared/main-footer';
import { SkipLink } from '@/components/shared/skip-link';
import { chakraPetch, jetBrainsMono } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'DevHorizon 2026',
    template: '%s | DevHorizon 2026'
  },
  description:
    'A three-day conference for engineers who build the interfaces humans use every day.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${chakraPetch.variable} ${jetBrainsMono.variable} antialiased`}
    >
      <body>
        <div className="px-4">
          <SkipLink />
          <NuqsAdapter>
            <div className="w-full max-w-340 mx-auto min-h-screen flex flex-col space-y-8">
              <MainHeader />
              {children}
              <MainFooter />
            </div>
            <div id="portal" />
          </NuqsAdapter>
        </div>
      </body>
    </html>
  );
}
