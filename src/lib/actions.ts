'use server';

import {
  generateUpskillingRoadmap,
} from '@/ai/flows/generate-upskilling-roadmap';
import {
  adjustAIRulesetBasedOnAdminFeedback,
} from '@/ai/flows/adjust-ai-ruleset-based-on-admin-feedback';
import { chat } from '@/ai/flows/chat';
import { MessageData } from 'genkit';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { Job } from './types';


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
      roadmap: result,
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

// This action is now a placeholder. The logic is handled on the client-side with localStorage.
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
    
    // The actual data handling is now in the AuthProvider.
    // We can still revalidate and redirect here.
    revalidatePath('/employer');
    revalidatePath('/student');
    redirect('/employer');
}


const chatSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
  history: z.string().optional(),
});

export async function chatAction(prevState: any, formData: FormData) {
  const validatedFields = chatSchema.safeParse({
    message: formData.get('message'),
    history: formData.get('history'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input.',
      errors: validatedFields.error.flatten().fieldErrors,
      response: null,
    };
  }

  const history: MessageData[] = validatedFields.data.history
    ? JSON.parse(validatedFields.data.history)
    : [];

  try {
    const response = await chat({
      message: validatedFields.data.message,
      history,
    });
    return {
      message: 'Success',
      errors: null,
      response,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred.',
      errors: null,
      response: 'Sorry, I am having trouble thinking right now.',
    };
  }
}
