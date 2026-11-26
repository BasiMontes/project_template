import type { Metadata } from 'next';
import { LegalPage } from '@features/consent';

export const metadata: Metadata = { title: 'Privacy policy' };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>Say who runs this service, what data it collects, why, for how long, who processes it and how to ask for it to be deleted.</p>
      <p>This base keeps account emails in Supabase. Server errors go to Sentry when it is configured. Usage analytics (PostHog) and browser error reports (Sentry) run only after a visitor accepts.</p>
    </LegalPage>
  );
}
