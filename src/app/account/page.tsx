import type { Metadata } from 'next';
import { AuthScreen, requireUser, SignOutButton } from '@features/auth';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Your account' };

export default async function AccountPage() {
  const user = await requireUser('/account');

  return (
    <AuthScreen
      title="Your account"
      footer={<Link className="underline" href="/update-password">Change password</Link>}
    >
      <p>
        Signed in as
        {' '}
        <strong>{user.email}</strong>
      </p>
      <SignOutButton />
    </AuthScreen>
  );
}
