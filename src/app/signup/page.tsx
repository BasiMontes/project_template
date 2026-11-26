import type { Metadata } from 'next';
import { AuthScreen, SignupForm } from '@features/auth';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Create account' };

export default function SignupPage() {
  return (
    <AuthScreen
      title="Create account"
      description="Use at least 8 characters for the password."
      footer={<Link className="underline" href="/login">I already have an account</Link>}
    >
      <SignupForm />
    </AuthScreen>
  );
}
