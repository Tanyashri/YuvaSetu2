'use client';

import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Briefcase, Wand2, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

const features = [
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: 'AI Job Matching',
      description: 'Our intelligent engine connects you with the perfect opportunities based on your unique skill set.',
    },
    {
      icon: <Wand2 className="h-8 w-8" />,
      title: 'Personalized Roadmaps',
      description: 'Generate custom learning paths to acquire the skills needed for your dream job.',
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Direct Employer Access',
      description: 'Showcase your profile to top companies and get shortlisted for exclusive roles.',
    },
];

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="container mx-auto flex items-center justify-between p-4">
        <Logo />
        <nav className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">
              Sign Up <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col items-center justify-center text-center container mx-auto py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full">
            <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-primary/20 blur-3xl animate-blob"></div>
            <div
              className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-accent/20 blur-3xl animate-blob"
              style={{ animationDelay: '2s' }}
            ></div>
             <div
              className="absolute -bottom-40 -left-20 h-72 w-72 rounded-full bg-secondary/20 blur-3xl animate-blob"
              style={{ animationDelay: '4s' }}
            ></div>
        </div>
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Connect, Grow, and Succeed with YuvaSetu
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Bridging the gap between talented students and top employers with AI-powered job matching and personalized career roadmaps.
        </p>
        <div className="mt-10 flex items-center gap-4">
          <Button size="lg" asChild>
            <Link href="/signup">Get Started for Free</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#">Learn More</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container mx-auto">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">Why YuvaSetu?</h2>
            <p className="mt-2 text-muted-foreground">The ultimate platform for career acceleration.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3 [perspective:1000px]">
             {features.map((feature, index) => (
                <div key={index} className="flashcard-container h-52">
                    <Card className="flashcard w-full h-full">
                        <div className="flashcard-front flex flex-col items-center justify-center text-center p-6 bg-card rounded-lg">
                            <div className="rounded-full bg-primary/20 p-4 text-primary">
                                {feature.icon}
                            </div>
                            <h3 className="mt-4 font-headline text-xl font-semibold">{feature.title}</h3>
                        </div>
                        <div className="flashcard-back flex flex-col items-center justify-center text-center p-6 bg-accent text-accent-foreground rounded-lg">
                            <h3 className="font-headline text-xl font-semibold">{feature.title}</h3>
                             <p className="mt-2 text-sm">{feature.description}</p>
                        </div>
                    </Card>
                </div>
            ))}
          </div>
        </div>
      </section>

       {/* Footer */}
       <footer className="container mx-auto flex items-center justify-between p-4 text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} YuvaSetu Connect. All rights reserved.</p>
        <div className="flex gap-4">
            <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground">Terms of Service</Link>
        </div>
       </footer>
    </main>
  );
}
