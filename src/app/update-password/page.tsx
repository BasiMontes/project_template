import type { Metadata } from 'next';
import { AuthScreen, getSignedInUser, UpdatePasswordForm } from '@features/auth';
import Link from 'next/link';
import { buttonVariants } from '@/platform/ui/button';

export const metadata: Metadata = { title: 'New password' };

export default async function UpdatePasswordPage() {
  const user = await getSignedInUser();

  if (!user) {
    return (
      <AuthScreen title="This link has expired" description="Links to choose a new password only work for a while.">
        <Link className={buttonVariants()} href="/forgot-password">Ask for a new link</Link>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen title="Choose a new password" footer={<Link className="underline" href="/account">Back to your account</Link>}>
      <UpdatePasswordForm />
    </AuthScreen>
  );
}
