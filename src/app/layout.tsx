import type { Metadata } from 'next';
import { Urbanist } from 'next/font/google';

import GoogleAnalytics from '@src/components/GoogleAnalytics';
import { Providers } from '@src/components/providers';
import StyledComponentsRegistry from '@src/components/styled-registry';
import { Layout } from '@src/components/templates/layout';

import '../../styles/globals.css';

const urbanist = Urbanist({ subsets: ['latin'], variable: '--font-urbanist' });

export const metadata: Metadata = {
  title: 'Chow Luck Club',
  description:
    'Chow Luck Club is a digital platform designed to help users discover great restaurants, products, and businesses in Auckland.',
  icons: {
    icon: '/favicons/favicon-32.png',
    apple: '/favicons/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${urbanist.className} ${urbanist.variable} font-sans`}>
        <StyledComponentsRegistry>
          <Providers>
            <GoogleAnalytics />
            <Layout>{children}</Layout>
            <div id="portal" className={`${urbanist.variable} font-sans`} />
          </Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
