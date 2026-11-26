import type { Metadata } from 'next';
import { AuthScreen, ErrorMessage, ForgotPasswordForm } from '@features/auth';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Reset password' };

export default async function ForgotPasswordPage({ searchParams }: PageProps<'/forgot-password'>) {
  const { error } = await searchParams;

  return (
    <AuthScreen
      title="Reset password"
      description="We will email you a link to choose a new one."
      footer={<Link className="underline" href="/login">Back to sign in</Link>}
    >
      <ErrorMessage>{error === 'invalid-link' ? 'That link is no longer valid. Ask for a new one.' : undefined}</ErrorMessage>
      <ForgotPasswordForm />
    </AuthScreen>
  );
}
