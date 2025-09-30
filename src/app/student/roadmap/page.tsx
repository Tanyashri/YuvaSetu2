'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { generateRoadmapAction } from '@/lib/actions';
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
import { Loader2, Wand2 } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import ReactMarkdown from 'react-markdown';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Roadmap
        </>
      )}
    </Button>
  );
}

export default function RoadmapGeneratorPage() {
  const initialState = { message: null, errors: null, roadmap: null };
  const [state, dispatch] = useActionState(generateRoadmapAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message === 'An error occurred while generating the roadmap.') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="container mx-auto grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            AI-Powered Upskilling Roadmap
          </CardTitle>
          <CardDescription>
            Tell us your skills and career goals, and our AI will create a
            customized learning plan for you.
          </CardDescription>
        </CardHeader>
        <form action={dispatch}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentSkills">Your Current Skills</Label>
              <Textarea
                id="currentSkills"
                name="currentSkills"
                placeholder="e.g., HTML, CSS, basic JavaScript"
                required
              />
              {state.errors?.currentSkills && (
                <p className="text-sm text-destructive">
                  {state.errors.currentSkills[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="desiredJobRole">Desired Job Role</Label>
              <Input
                id="desiredJobRole"
                name="desiredJobRole"
                placeholder="e.g., Frontend Developer"
                required
              />
              {state.errors?.desiredJobRole && (
                <p className="text-sm text-destructive">
                  {state.errors.desiredJobRole[0]}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Your Personalized Roadmap
          </CardTitle>
          <CardDescription>
            Follow these steps to achieve your career goals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {state.roadmap ? (
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <ReactMarkdown>{state.roadmap.roadmap}</ReactMarkdown>
            </div>
          ) : (
            <div className="flex h-64 flex-col items-center justify-center rounded-lg border-2 border-dashed">
              <Wand2 className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">
                Your roadmap will appear here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
