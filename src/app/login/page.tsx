'use client';

import AuthForm from '@/components/auth-form';
import Logo from '@/components/logo';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background/80 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/">
            <Logo className="mx-auto mb-4" />
          </Link>
          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome Back
          </h1>
          <p className="mt-2 text-muted-foreground">
            Sign in to bridge the gap to your future career.
          </p>
        </div>
        <AuthForm />
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link href="/signup" className="font-semibold text-primary hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
}
