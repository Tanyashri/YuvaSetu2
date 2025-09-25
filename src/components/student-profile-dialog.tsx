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
import type { User, Application } from '@/lib/types';
import { Mail, Briefcase, Link as LinkIcon, FileText } from 'lucide-react';
import Link from 'next/link';

interface StudentProfileDialogProps {
  student: User;
  application?: Application;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function StudentProfileDialog({
  student,
  application,
  open,
  onOpenChange,
}: StudentProfileDialogProps) {
  if (!student) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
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
               {student.portfolio && (
                <DialogDescription className="flex items-center gap-2">
                    <LinkIcon className="h-4 w-4" />
                    <a href={student.portfolio} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        Portfolio
                    </a>
                </DialogDescription>
              )}
            </div>
          </div>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            {student.bio && (
                 <div>
                    <h3 className="font-semibold mb-2">Bio</h3>
                    <p className="text-sm text-muted-foreground">{student.bio}</p>
                </div>
            )}
            
            {application?.coverLetter && (
                 <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                        <FileText className="h-5 w-5" /> Cover Letter
                    </h3>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md border">{application.coverLetter}</p>
                </div>
            )}

          <div>
            <h3 className="font-semibold flex items-center gap-2 mb-2">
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

        </div>
      </DialogContent>
    </Dialog>
  );
}
