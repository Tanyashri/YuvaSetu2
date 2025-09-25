'use client';

import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Briefcase, Wand2, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="container mx-auto flex items-center justify-between p-4">
        <Logo />
        <nav className="flex items-center gap-4">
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
      <section className="flex-1 flex flex-col items-center justify-center text-center container mx-auto py-16 md:py-24">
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
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="rounded-full bg-primary/20 p-4 text-primary">
                <Briefcase className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-headline text-xl font-semibold">AI Job Matching</h3>
              <p className="mt-2 text-muted-foreground">Our intelligent engine connects you with the perfect opportunities based on your unique skill set.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="rounded-full bg-primary/20 p-4 text-primary">
                <Wand2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-headline text-xl font-semibold">Personalized Roadmaps</h3>
              <p className="mt-2 text-muted-foreground">Generate custom learning paths to acquire the skills needed for your dream job.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="rounded-full bg-primary/20 p-4 text-primary">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-headline text-xl font-semibold">Direct Employer Access</h3>
              <p className="mt-2 text-muted-foreground">Showcase your profile to top companies and get shortlisted for exclusive roles.</p>
            </div>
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