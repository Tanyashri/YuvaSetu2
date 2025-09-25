import { cn } from '@/lib/utils';
import { Briefcase } from 'lucide-react';

type LogoProps = {
  className?: string;
  iconOnly?: boolean;
};

export default function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-primary',
        className
      )}
    >
      <Briefcase className="h-8 w-8" />
      {!iconOnly && (
        <span className="font-headline text-2xl font-bold">
          YuvaSetu
        </span>
      )}
    </div>
  );
}
