'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useState, useEffect } from 'react';
import { adjustRulesetAction } from '@/lib/actions';
import { Loader2, Sparkles, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import type { Application } from '@/lib/types';
import { useAuth } from '@/context/auth-provider';


function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <Button size="sm" type="submit" disabled={pending}>
        {pending ? (
            <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adjusting...
            </>
        ) : (
            <>
                <Sparkles className="mr-2 h-4 w-4" />
                Adjust Ruleset
            </>
        )}
      </Button>
    );
}

export default function AdminDashboardPage() {
    const { applications, getStudentById, getJobById, getCompanyByEmployerId } = useAuth();
    const [currentRuleset, setCurrentRuleset] = useState(
      'score = (matching_skills / required_skills); suggestion_threshold = 0.5;'
    );
    const { toast } = useToast();

    const initialState = { message: null, errors: null, adjustedRuleset: null };
    const [state, dispatch] = useActionState(adjustRulesetAction, initialState);
    const { pending } = useFormStatus();
    
    useEffect(() => {
        if (state.adjustedRuleset) {
            setCurrentRuleset(state.adjustedRuleset);
            toast({
                title: 'AI Ruleset Updated',
                description: 'The AI matching rules have been adjusted based on your feedback.',
            });
        }
        if (state.message && state.message !== 'Success') {
            toast({
                title: 'Error',
                description: state.message,
                variant: 'destructive',
            });
        }
    }, [state, toast]);

  const statusColors: { [key in Application['status']]: string } = {
    applied: 'bg-blue-100 text-blue-800 border-blue-200',
    shortlisted: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    rejected: 'bg-red-100 text-red-800 border-red-200',
    suggested: 'bg-purple-100 text-purple-800 border-purple-200',
  };

  return (
    <div className="container mx-auto grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Application Monitoring
            </CardTitle>
            <CardDescription>
              Overview of all job applications in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Job Title</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((app) => {
                  const student = getStudentById(app.studentId);
                  const job = getJobById(app.jobId);
                  const company = getCompanyByEmployerId(job?.employerId || '');
                  return (
                    <TableRow key={app.id}>
                      <TableCell className="font-medium">
                        {student?.name}
                      </TableCell>
                      <TableCell>{job?.title}</TableCell>
                      <TableCell className="text-muted-foreground">{company}</TableCell>
                      <TableCell>
                        <Badge className={cn(statusColors[app.status])}>{app.status}</Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2 text-2xl">
                <Bot /> AI Ruleset Control
            </CardTitle>
            <CardDescription>
              Refine the AI's job matching logic with your feedback.
            </CardDescription>
          </CardHeader>
          <form action={dispatch}>
            <CardContent className="space-y-4">
               <div>
                  <Label>Current Ruleset</Label>
                   <p className={cn("mt-1 rounded-md bg-muted/50 p-3 font-mono text-xs text-muted-foreground transition-all", pending && 'animate-pulse opacity-50')}>
                    {currentRuleset}
                   </p>
               </div>
               <div className="space-y-2">
                  <Label htmlFor="feedback">Admin Feedback</Label>
                  <Textarea
                    id="feedback"
                    name="feedback"
                    placeholder="e.g., The AI is suggesting too many under-qualified candidates. Make the matching stricter."
                    required
                  />
                  <input type="hidden" name="currentRuleset" value={currentRuleset} />
               </div>
               {state.errors?.feedback && (
                  <p className="text-sm font-medium text-destructive">{state.errors.feedback[0]}</p>
                )}
            </CardContent>
            <CardFooter className="flex justify-end">
                <SubmitButton />
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}