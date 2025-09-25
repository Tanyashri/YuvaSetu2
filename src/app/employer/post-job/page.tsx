'use client';

import { useFormState, useFormStatus } from 'react-dom';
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
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { Job } from '@/lib/types';
import { useRouter } from 'next/navigation';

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
  const { user, addJob } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;

    const formData = new FormData(event.currentTarget);
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const requiredSkills = formData.get('requiredSkills') as string;

    // Basic validation
    if (!title || !description || !requiredSkills) {
        toast({
            title: "Validation Error",
            description: "Please fill out all fields.",
            variant: "destructive",
        });
        return;
    }

    const newJob: Job = {
        id: `job-${Date.now()}`,
        title,
        description,
        employerId: user.id,
        requiredSkills: requiredSkills.split(',').map(skill => skill.trim()),
    };

    addJob(newJob);
    
    toast({
        title: "Internship Posted!",
        description: "Your new internship is now live for students to apply.",
    });
    
    formRef.current?.reset();
    router.push('/employer');
  };

  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="container mx-auto max-w-2xl">
      <form ref={formRef} onSubmit={handleSubmit}>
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
