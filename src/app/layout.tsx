import type { Metadata } from 'next';
import { ConsentBanner, ConsentProvider, LegalFooter, Telemetry } from '@features/consent';
import { cn } from 'cn';
import { Geist } from 'next/font/google';
import { cookies } from 'next/headers';
import { consentCookieName, parseConsent } from '@/platform/consent/cookie';
import { getAnalyticsEnv, getSentryDsn } from '@/platform/env';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'App',
  description: 'Replace this description with the product pitch.',
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  // Reading cookies renders every page per request, which the nonce needs: a prerendered page would have its scripts blocked.
  const decision = parseConsent((await cookies()).get(consentCookieName)?.value);
  const needsConsent = Boolean(getSentryDsn() || getAnalyticsEnv());

  return (
    <html lang="en" className={cn('font-sans', geist.variable)}>
      <body className="flex min-h-dvh flex-col">
        <ConsentProvider initialDecision={decision} required={needsConsent}>
          {children}
          <LegalFooter />
          <ConsentBanner />
          <Telemetry />
        </ConsentProvider>
      </body>
    </html>
  );
}
