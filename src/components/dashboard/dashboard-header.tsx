import Link from 'next/link';
import Logo from '@/components/logo';
import { MainNav } from './main-nav';
import { UserNav } from './user-nav';
import { type User } from '@/lib/types';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { ThemeToggle } from '../theme-toggle';

interface DashboardHeaderProps {
  user: User;
}

export default function DashboardHeader({ user }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <nav className="hidden w-full flex-row items-center gap-6 text-lg font-medium md:flex">
        <Link
          href={`/${user.role}`}
          className="flex items-center gap-2 text-lg font-semibold"
        >
          <Logo />
          <span className="sr-only">YuvaSetu</span>
        </Link>
        <MainNav role={user.role} />
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href={`/${user.role}`}
              className="flex items-center gap-2 text-lg font-semibold"
            >
              <Logo />
              <span className="sr-only">YuvaSetu</span>
            </Link>
            <MainNav role={user.role} isMobile />
          </nav>
        </SheetContent>
      </Sheet>
      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />
        <UserNav user={user} />
      </div>
    </header>
  );
}
