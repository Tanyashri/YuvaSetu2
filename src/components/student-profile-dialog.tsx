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
import { Mail, Briefcase, FileText, File, Github, Linkedin, User as UserIcon } from 'lucide-react';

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
          <div className="flex flex-col items-center gap-4 text-center">
            <Avatar className="h-24 w-24">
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
              <DialogDescription className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4" /> {student.email}
              </DialogDescription>
            </div>
             <div className="flex items-center gap-4 text-muted-foreground">
                {student.linkedinUrl && (
                    <a href={student.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary hover:underline">
                        <Linkedin className="h-4 w-4" /> LinkedIn
                    </a>
                )}
                 {student.githubUrl && (
                    <a href={student.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary hover:underline">
                        <Github className="h-4 w-4" /> GitHub
                    </a>
                )}
                 {student.resumeUrl && (
                    <a href={student.resumeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary hover:underline">
                        <File className="h-4 w-4" /> Resume
                    </a>
                )}
              </div>
          </div>
        </DialogHeader>
        <div className="grid gap-6 py-4">
            {student.bio && (
                 <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2 text-base">
                        <UserIcon className="h-5 w-5" /> Bio
                    </h3>
                    <p className="text-sm text-muted-foreground">{student.bio}</p>
                </div>
            )}
            
            {application?.coverLetter && (
                 <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2 text-base">
                        <FileText className="h-5 w-5" /> Cover Letter
                    </h3>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md border">{application.coverLetter}</p>
                </div>
            )}

          <div>
            <h3 className="font-semibold flex items-center gap-2 mb-3 text-base">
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
