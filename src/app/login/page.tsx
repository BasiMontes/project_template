import type { Metadata } from 'next';
import { AuthScreen, ErrorMessage, LoginForm, Notice } from '@features/auth';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Sign in' };

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const { next, error, notice } = await searchParams;

  return (
    <AuthScreen
      title="Sign in"
      footer={(
        <>
          <Link className="underline" href="/signup">Create an account</Link>
          <Link className="underline" href="/forgot-password">Forgot your password?</Link>
        </>
      )}
    >
      {notice === 'password-updated' && <Notice>Password saved. Sign in with the new one.</Notice>}
      <ErrorMessage>
        {error === 'invalid-link' ? 'That link did not sign you in. If you were confirming your email, sign in below.' : undefined}
      </ErrorMessage>
      <LoginForm next={typeof next === 'string' ? next : undefined} />
    </AuthScreen>
  );
}
