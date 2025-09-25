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
