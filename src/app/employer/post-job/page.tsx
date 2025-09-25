'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { postJobAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Briefcase } from 'lucide-react';
import { useAuth } from '@/context/auth-provider';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Posting...
        </>
      ) : (
        <>
          <Briefcase className="mr-2 h-4 w-4" />
          Post Internship
        </>
      )}
    </Button>
  );
}

export default function PostJobPage() {
  const { user } = useAuth();
  const initialState = { message: null, errors: null };
  const [state, dispatch] = useActionState(postJobAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message && state.message !== 'Success') {
      toast({
        title: 'Error Posting Job',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="container mx-auto max-w-2xl">
      <form action={dispatch}>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Post a New Internship
            </CardTitle>
            <CardDescription>
              Fill out the details below to find the perfect candidate for your
              next internship role.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <input type="hidden" name="employerId" value={user.id} />
            <div className="space-y-2">
              <Label htmlFor="title">Internship Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="e.g., Software Engineering Intern"
                required
              />
              {state?.errors?.title && (
                <p className="text-sm text-destructive">
                  {state.errors.title[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe the role, responsibilities, and what a student will learn."
                required
                className="min-h-[120px]"
              />
              {state?.errors?.description && (
                <p className="text-sm text-destructive">
                  {state.errors.description[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="requiredSkills">Required Skills</Label>
              <Input
                id="requiredSkills"
                name="requiredSkills"
                placeholder="e.g., React, Node.js, Python"
                required
              />
              <p className="text-xs text-muted-foreground">
                Enter skills separated by commas.
              </p>
              {state?.errors?.requiredSkills && (
                <p className="text-sm text-destructive">
                  {state.errors.requiredSkills[0]}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
