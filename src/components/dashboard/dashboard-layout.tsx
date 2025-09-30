'use client';

import { ReactNode } from 'react';
import type { Role } from '@/lib/types';
import { useRequireAuth } from '@/context/auth-provider';
import DashboardHeader from './dashboard-header';
import { Skeleton } from '@/components/ui/skeleton';
import Chatbot from '@/components/chatbot/chatbot';


interface DashboardLayoutProps {
  requiredRole: Role;
  children: ReactNode;
}

export default function DashboardLayout({
  requiredRole,
  children,
}: DashboardLayoutProps) {
  const { user, isLoading } = useRequireAuth(requiredRole);

  if (isLoading || !user) {
    return (
      <div className="flex h-screen w-full flex-col">
        <header className="flex h-16 items-center border-b px-4 md:px-6">
          <Skeleton className="h-8 w-36" />
          <div className="ml-auto flex items-center gap-4">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8">
          <Skeleton className="h-96 w-full" />
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader user={user} />
      <main className="flex-1 bg-background/80 p-4 sm:p-6 md:p-10">
        {children}
      </main>
      <Chatbot />
    </div>
  );
}
