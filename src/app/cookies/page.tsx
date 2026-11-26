import type { Metadata } from 'next';
import { LegalPage } from '@features/consent';

export const metadata: Metadata = { title: 'Cookie policy' };

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie policy">
      <ul className="flex list-disc flex-col gap-2 pl-5">
        <li>Session cookies from Supabase (names starting with sb-): needed to keep you signed in.</li>
        <li>consent: remembers your cookie choice for one year.</li>
        <li>Analytics cookie and storage from PostHog (names starting with ph_): only after you accept.</li>
        <li>Bot protection by Cloudflare Turnstile on the sign-in forms, when it is configured.</li>
      </ul>
      <p>You can change your choice at any time from the Cookie settings link at the bottom of every page.</p>
    </LegalPage>
  );
}
