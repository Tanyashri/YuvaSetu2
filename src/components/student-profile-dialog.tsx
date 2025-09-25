'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { User } from '@/lib/types';
import { Mail, Briefcase } from 'lucide-react';

interface StudentProfileDialogProps {
  student: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function StudentProfileDialog({
  student,
  open,
  onOpenChange,
}: StudentProfileDialogProps) {
  if (!student) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={student.avatarUrl} alt={student.name} />
              <AvatarFallback>
                {student.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <DialogTitle className="font-headline text-2xl">
                {student.name}
              </DialogTitle>
              <DialogDescription className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> {student.email}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Briefcase className="h-5 w-5" /> Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {student.skills && student.skills.length > 0 ? (
              student.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-base px-3 py-1">
                  {skill}
                </Badge>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No skills listed.
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
