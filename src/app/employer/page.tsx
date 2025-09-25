'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuth } from '@/context/auth-provider';
import { useToast } from '@/hooks/use-toast';
import { getStudentById } from '@/lib/mock-data';
import type { Application, Job, User } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';

const AI_SUGGESTION_THRESHOLD = 0.5;

function getAiSuggestionScore(student: User, job: Job): number {
  if (!student.skills || student.skills.length === 0) return 0;
  const matchingSkills = student.skills.filter((skill) =>
    job.requiredSkills.includes(skill)
  );
  return matchingSkills.length / job.requiredSkills.length;
}

export default function EmployerDashboardPage() {
  const { user, jobs, applications, updateApplicationStatus } = useAuth();
  const { toast } = useToast();

  if (!user) return null;

  const employerJobs = jobs.filter((job) => job.employerId === user.id);

  const handleApplicationStatus = (
    appId: string,
    newStatus: 'shortlisted' | 'rejected'
  ) => {
    updateApplicationStatus(appId, newStatus);
    toast({
      title: `Candidate ${newStatus}`,
      description: 'The applicant status has been updated.',
    });
  };

  return (
    <div className="container mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Manage Job Postings
          </CardTitle>
          <CardDescription>
            Review applicants and manage your job listings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {employerJobs.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {employerJobs.map((job) => {
                const jobApplications = applications
                  .filter((app) => app.jobId === job.id)
                  .map((app) => {
                    const student = getStudentById(app.studentId);
                    if (!student) return null;
                    const score = getAiSuggestionScore(student, job);
                    return { ...app, student, score };
                  })
                  .filter((app): app is Exclude<typeof app, null> => app !== null)
                  .sort((a, b) => b.score - a.score);

                return (
                  <AccordionItem value={job.id} key={job.id}>
                    <AccordionTrigger className="font-headline text-lg hover:no-underline">
                      <div className="flex items-center gap-4">
                        {job.title}
                        <Badge variant="outline">
                          {jobApplications.length} Applicants
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                      {jobApplications.length > 0 ? (
                        jobApplications.map((app) => (
                          <Card
                            key={app.id}
                            className={cn(
                              'transition-all',
                              app.status === 'shortlisted' &&
                                'border-green-500 bg-green-50/50',
                              app.status === 'rejected' &&
                                'border-red-500 bg-red-50/50 opacity-70'
                            )}
                          >
                            <CardContent className="flex items-center gap-4 p-4">
                              <Avatar className="h-12 w-12">
                                <AvatarImage
                                  src={app.student.avatarUrl}
                                  alt={app.student.name}
                                />
                                <AvatarFallback>
                                  {app.student.name
                                    .split(' ')
                                    .map((n) => n[0])
                                    .join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <p className="font-semibold">
                                    {app.student.name}
                                  </p>
                                  {app.score >= AI_SUGGESTION_THRESHOLD && (
                                    <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/30">
                                      ✨ AI Suggested
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  Skill Match: {Math.round(app.score * 100)}%
                                </p>
                                <div className="mt-2 flex flex-wrap gap-1">
                                  {app.student.skills?.map((skill) => (
                                    <Badge
                                      key={skill}
                                      variant={
                                        job.requiredSkills.includes(skill)
                                          ? 'default'
                                          : 'secondary'
                                      }
                                      className={cn(
                                        job.requiredSkills.includes(skill) &&
                                          'bg-accent text-accent-foreground'
                                      )}
                                    >
                                      {skill}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div className="flex gap-2">
                                {app.status === 'applied' ||
                                app.status === 'suggested' ? (
                                  <>
                                    <Button
                                      variant="outline"
                                      size="icon"
                                      onClick={() =>
                                        handleApplicationStatus(
                                          app.id,
                                          'shortlisted'
                                        )
                                      }
                                      className="h-9 w-9 border-green-500 text-green-500 hover:bg-green-100 hover:text-green-600"
                                    >
                                      <Check className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      variant="outline"
                                      size="icon"
                                      onClick={() =>
                                        handleApplicationStatus(
                                          app.id,
                                          'rejected'
                                        )
                                      }
                                      className="h-9 w-9 border-red-500 text-red-500 hover:bg-red-100 hover:text-red-600"
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </>
                                ) : (
                                  <Badge
                                    variant="outline"
                                    className={cn(
                                      app.status === 'shortlisted' &&
                                        'border-green-500 text-green-600',
                                      app.status === 'rejected' &&
                                        'border-red-500 text-red-600'
                                    )}
                                  >
                                    {app.status}
                                  </Badge>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      ) : (
                        <p className="py-4 text-center text-muted-foreground">
                          No applicants for this job yet.
                        </p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          ) : (
             <p className="py-4 text-center text-muted-foreground">
                You haven't posted any jobs yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
