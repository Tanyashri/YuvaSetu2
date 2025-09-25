'use client';

import AuthForm from '@/components/auth-form';
import Logo from '@/components/logo';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Logo className="mx-auto mb-4" />
          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome to YuvaSetu Connect
          </h1>
          <p className="mt-2 text-muted-foreground">
            Sign in to bridge the gap to your future career.
          </p>
        </div>
        <AuthForm />
      </div>
    </main>
  );
}
