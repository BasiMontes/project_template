import Link from 'next/link';
import { buttonVariants } from '@/platform/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/platform/ui/card';

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center p-6">
      <Card>
        <CardHeader>
          <CardTitle>
            <h1>App</h1>
          </CardTitle>
          <CardDescription>Your product starts here.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Replace this screen with the first thing your users need.</p>
        </CardContent>
        <CardFooter className="gap-2">
          <Link className={buttonVariants()} href="/signup">Create account</Link>
          <Link className={buttonVariants({ variant: 'outline' })} href="/login">Sign in</Link>
        </CardFooter>
      </Card>
    </main>
  );
}
