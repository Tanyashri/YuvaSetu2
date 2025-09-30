'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import type { Role } from '@/lib/types';

interface MainNavProps {
  role: Role;
  isMobile?: boolean;
}

export function MainNav({ role, isMobile = false }: MainNavProps) {
  const pathname = usePathname();

  const getNavLinks = () => {
    switch (role) {
      case 'student':
        return [
          { href: '/student', label: 'Dashboard' },
          { href: '/student/roadmap', label: 'Roadmap' },
          { href: '/student/profile', label: 'Profile' },
        ];
      case 'employer':
        return [
          { href: '/employer', label: 'Dashboard' },
          { href: '/employer/post-job', label: 'Post Internship' },
          { href: '/employer/profile', label: 'Profile' },
        ];
      case 'admin':
        return [{ href: '/admin', label: 'Dashboard' }];
      default:
        return [];
    }
  };

  const navLinks = getNavLinks();

  const linkClass = (href: string) =>
    cn(
      'transition-colors hover:text-foreground',
      pathname === href ? 'text-foreground' : 'text-muted-foreground',
      isMobile ? 'text-xl' : 'text-sm'
    );

  return (
    <div
      className={cn(
        'items-center gap-6',
        isMobile ? 'flex flex-col space-y-4 pt-4' : 'flex flex-row'
      )}
    >
      {navLinks.map((link) => (
        <Link key={link.href} href={link.href} className={linkClass(link.href)}>
          {link.label}
        </Link>
      ))}
    </div>
  );
}