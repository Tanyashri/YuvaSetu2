'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Application, Job } from '@/lib/types';
import { useAuth } from '@/context/auth-provider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  FileText,
  Briefcase,
  CheckCircle,
  XCircle,
  Clock,
  Star,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMemo, useState } from 'react';
import ApplyJobDialog from '@/components/apply-job-dialog';

export default function StudentDashboardPage() {
  const { user, jobs, applications, addApplication, getJobById, getCompanyByEmployerId } = useAuth();
  const { toast } = useToast();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);


  const studentApplications = useMemo(() => {
      if (!user) return [];
      return applications.filter((app) => app.studentId === user.id);
  }, [applications, user]);

  const availableJobs = useMemo(() => {
    if (!user) return [];
    const appliedJobIds = studentApplications.map((app) => app.jobId);
    return jobs.filter((job) => !appliedJobIds.includes(job.id));
  }, [jobs, studentApplications, user]);


  if (!user) return null;

  const handleApplySubmit = (jobId: string, coverLetter: string) => {
    const job = jobs.find(j => j.id === jobId);
    if (!job || !user) return;

    const newApplication: Application = {
      id: `app-${Date.now()}`,
      jobId,
      studentId: user.id,
      status: 'applied',
      coverLetter,
    };
    addApplication(newApplication);
    toast({
      title: 'Application Sent!',
      description: `You have successfully applied for the ${job.title} position.`,
    });
    setSelectedJob(null);
  };

  const statusIcons = {
    applied: <Clock className="mr-2 h-4 w-4 text-blue-500" />,
    shortlisted: <Star className="mr-2 h-4 w-4 text-yellow-500" />,
    rejected: <XCircle className="mr-2 h-4 w-4 text-red-500" />,
    suggested: <Clock className="mr-2 h-4 w-4 text-blue-500" />, // Same as applied for student view
  };

   const statusColors: { [key in Application['status']]: string } = {
    applied: 'bg-blue-100 text-blue-800 border-blue-200',
    shortlisted: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    rejected: 'bg-red-100 text-red-800 border-red-200',
    suggested: 'bg-blue-100 text-blue-800 border-blue-200',
  };


  return (
    <>
    {selectedJob && (
        <ApplyJobDialog 
            job={selectedJob}
            open={!!selectedJob}
            onOpenChange={(isOpen) => !isOpen && setSelectedJob(null)}
            onSubmit={handleApplySubmit}
        />
    )}
    <div className="container mx-auto grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2 text-2xl">
              <Briefcase /> Available Jobs
            </CardTitle>
            <CardDescription>
              Browse and apply for jobs that match your skills.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {availableJobs.length > 0 ? (
              availableJobs.map((job) => (
                <Card
                  key={job.id}
                  className="transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="font-headline text-lg">
                          {job.title}
                        </CardTitle>
                        <CardDescription>
                          {getCompanyByEmployerId(job.employerId)}
                        </CardDescription>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => setSelectedJob(job)}
                        className="bg-accent text-accent-foreground hover:bg-accent/80"
                      >
                        Apply
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-sm font-semibold">Skills:</span>
                      {job.requiredSkills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground">
                No new jobs available.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2 text-2xl">
              <FileText /> My Applications
            </CardTitle>
            <CardDescription>
              Track the status of your job applications.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {studentApplications.length > 0 ? (
              studentApplications.map((app) => {
                const job = getJobById(app.jobId);
                return (
                  <div
                    key={app.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div>
                      <p className="font-semibold">{job?.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {getCompanyByEmployerId(job?.employerId || '')}
                      </p>
                    </div>
                    <Badge
                      className={cn('flex items-center', statusColors[app.status])}
                    >
                      {statusIcons[app.status]}
                      {app.status}
                    </Badge>
                  </div>
                );
              })
            ) : (
              <p className="text-center text-muted-foreground">
                You haven&apos;t applied for any jobs yet.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
}
