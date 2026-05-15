import { Chakra_Petch, JetBrains_Mono } from 'next/font/google';

export const chakraPetch = Chakra_Petch({
  weight: ['700', '600', '400'],
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-chakra-petch'
});

export const jetBrainsMono = JetBrains_Mono({
  weight: ['800', '700', '500', '400'],
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-jetbrains-mono'
});
