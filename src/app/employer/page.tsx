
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
import type { Application, Job, User } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check, X, Star, Eye } from 'lucide-react';
import { useMemo, useState, useEffect } from 'react';
import StudentProfileDialog from '@/components/student-profile-dialog';

const AI_SUGGESTION_THRESHOLD = 0.5;

function getAiSuggestionScore(student: User, job: Job): number {
  if (!student.skills || student.skills.length === 0) return 0;
  const matchingSkills = student.skills.filter((skill) =>
    job.requiredSkills.includes(skill)
  );
  return matchingSkills.length / job.requiredSkills.length;
}

type ApplicantInfo = {
    student: User;
    application: Application;
}

export default function EmployerDashboardPage() {
  const { user, jobs, applications, updateApplicationStatus, getStudentById, getJobById } = useAuth();
  const { toast } = useToast();
  const [selectedApplicant, setSelectedApplicant] = useState<ApplicantInfo | null>(null);

  const employerJobs = useMemo(() => {
    if (!user) return [];
    return jobs.filter((job) => job.employerId === user.id);
  }, [jobs, user]);

  // Effect to automatically update status to 'suggested'
  useEffect(() => {
    const appsToUpdate: { id: string; status: 'suggested' }[] = [];
    applications.forEach(app => {
      const job = getJobById(app.jobId);
      const student = getStudentById(app.studentId);
      if (app.status === 'applied' && job && student) {
        const score = getAiSuggestionScore(student, job);
        if (score >= AI_SUGGESTION_THRESHOLD) {
          appsToUpdate.push({ id: app.id, status: 'suggested' });
        }
      }
    });

    if (appsToUpdate.length > 0) {
        appsToUpdate.forEach(update => updateApplicationStatus(update.id, update.status));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [applications, jobs, user]); // Rerun when data changes


  const shortlistedApplications = useMemo(() => {
    if (!user) return [];
    const employerJobIds = employerJobs.map(job => job.id);
    return applications
      .filter(
        (app) =>
          employerJobIds.includes(app.jobId) && app.status === 'shortlisted'
      )
      .map((app) => {
        const student = getStudentById(app.studentId);
        const job = getJobById(app.jobId);
        return { ...app, student, job };
      })
       .filter((app): app is Exclude<typeof app, null> & { student: User, job: Job } => !!app.student && !!app.job);
  }, [applications, employerJobs, user, getStudentById, getJobById]);


  if (!user) return null;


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
    <div className="container mx-auto grid gap-8">
       {selectedApplicant && (
        <StudentProfileDialog
          student={selectedApplicant.student}
          application={selectedApplicant.application}
          open={!!selectedApplicant}
          onOpenChange={(isOpen) => {
            if (!isOpen) {
              setSelectedApplicant(null);
            }
          }}
        />
      )}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2 text-2xl">
            <Star className="text-yellow-500" /> Shortlisted Candidates
          </CardTitle>
          <CardDescription>
            A centralized view of top applicants you have shortlisted.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {shortlistedApplications.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
            {shortlistedApplications.map((app) => (
              <Card key={app.id} className="bg-green-50/30">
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
                      <p className="font-semibold">{app.student.name}</p>
                      <p className="text-sm text-muted-foreground">{app.job.title}</p>
                       <div className="mt-2 flex flex-wrap gap-1">
                        {app.student.skills?.map((skill) => (
                          <Badge
                            key={skill}
                            variant={
                              app.job.requiredSkills.includes(skill)
                                ? 'default'
                                : 'secondary'
                            }
                            className={cn(
                              app.job.requiredSkills.includes(skill) &&
                                'bg-accent text-accent-foreground'
                            )}
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                     <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedApplicant({student: app.student, application: app})}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                </CardContent>
              </Card>
            ))}
            </div>
          ) : (
             <p className="py-4 text-center text-muted-foreground">
                No candidates have been shortlisted yet.
            </p>
          )}
        </CardContent>
      </Card>
      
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
                  .filter((app): app is Exclude<typeof app, null> & {student: User} => app !== null)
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
                                  {app.status === 'suggested' && (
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
                              <div className="flex items-center gap-2">
                                 <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-9 w-9"
                                    onClick={() => setSelectedApplicant({student: app.student, application: app})}
                                >
                                    <Eye className="h-4 w-4" />
                                </Button>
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
