'use server';

import {
  generateUpskillingRoadmap,
  GenerateUpskillingRoadmapInput,
} from '@/ai/flows/generate-upskilling-roadmap';
import {
  adjustAIRulesetBasedOnAdminFeedback,
  AdjustAIRulesetBasedOnAdminFeedbackInput,
} from '@/ai/flows/adjust-ai-ruleset-based-on-admin-feedback';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { jobs } from '@/lib/mock-data';
import type { Job } from './types';
import { redirect } from 'next/navigation';


const roadmapSchema = z.object({
  currentSkills: z.string().min(1, 'Please enter your current skills.'),
  desiredJobRole: z.string().min(1, 'Please enter your desired job role.'),
});

export async function generateRoadmapAction(prevState: any, formData: FormData) {
  const validatedFields = roadmapSchema.safeParse({
    currentSkills: formData.get('currentSkills'),
    desiredJobRole: formData.get('desiredJobRole'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input.',
      errors: validatedFields.error.flatten().fieldErrors,
      roadmap: null,
    };
  }

  try {
    const result = await generateUpskillingRoadmap(validatedFields.data);
    return {
      message: 'Success',
      errors: null,
      roadmap: result.roadmap,
    };
  } catch (error) {
    return {
      message: 'An error occurred while generating the roadmap.',
      errors: null,
      roadmap: null,
    };
  }
}

const feedbackSchema = z.object({
  feedback: z.string().min(1, 'Feedback cannot be empty.'),
  currentRuleset: z.string(),
});

export async function adjustRulesetAction(prevState: any, formData: FormData) {
  const validatedFields = feedbackSchema.safeParse({
    feedback: formData.get('feedback'),
    currentRuleset: formData.get('currentRuleset'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input.',
      errors: validatedFields.error.flatten().fieldErrors,
      adjustedRuleset: null,
    };
  }

  try {
    const result = await adjustAIRulesetBasedOnAdminFeedback(
      validatedFields.data
    );
    revalidatePath('/admin');
    return {
      message: 'Success',
      errors: null,
      adjustedRuleset: result.adjustedRuleset,
    };
  } catch (error) {
    return {
      message: 'An error occurred while adjusting the ruleset.',
      errors: null,
      adjustedRuleset: null,
    };
  }
}

const postJobSchema = z.object({
    title: z.string().min(1, 'Title is required.'),
    description: z.string().min(1, 'Description is required.'),
    requiredSkills: z.string().min(1, 'Please list at least one skill.'),
    employerId: z.string(),
});

export async function postJobAction(prevState: any, formData: FormData) {
    const validatedFields = postJobSchema.safeParse({
        title: formData.get('title'),
        description: formData.get('description'),
        requiredSkills: formData.get('requiredSkills'),
        employerId: formData.get('employerId'),
    });

    if (!validatedFields.success) {
        return {
        message: 'Invalid input.',
        errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const { title, description, requiredSkills, employerId } = validatedFields.data;

    const newJob: Job = {
        id: `job-${Date.now()}`,
        title,
        description,
        employerId,
        requiredSkills: requiredSkills.split(',').map(skill => skill.trim()),
    };

    // In a real app, you'd save this to a database.
    // For this prototype, we're pushing to the mock data array.
    // This change will persist for the lifetime of the server instance.
    jobs.unshift(newJob);

    // Revalidate paths to show the new job
    revalidatePath('/student');
    revalidatePath('/employer');
    
    // Redirect back to the employer dashboard after successful submission
    redirect('/employer');
}
