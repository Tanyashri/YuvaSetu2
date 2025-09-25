'use client';

import SignUpForm from '@/components/signup-form';
import Logo from '@/components/logo';
import Link from 'next/link';

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background/80 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/">
            <Logo className="mx-auto mb-4" />
          </Link>
          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Create an Account
          </h1>
          <p className="mt-2 text-muted-foreground">
            Join the platform as a student or an employer.
          </p>
        </div>
        <SignUpForm />
         <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Sign In
            </Link>
          </p>
      </div>
    </main>
  );
}
