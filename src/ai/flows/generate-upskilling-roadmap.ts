// src/ai/flows/generate-upskilling-roadmap.ts
'use server';

/**
 * @fileOverview Generates a personalized upskilling roadmap for students based on their current skills and desired job role.
 *
 * - generateUpskillingRoadmap - A function that generates the upskilling roadmap.
 * - GenerateUpskillingRoadmapInput - The input type for the generateUpskillingRoadmap function.
 * - GenerateUpskillingRoadmapOutput - The return type for the generateUpskillingRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateUpskillingRoadmapInputSchema = z.object({
  currentSkills: z
    .string()
    .describe('The current skills of the student.'),
  desiredJobRole: z.string().describe('The desired job role of the student.'),
});

export type GenerateUpskillingRoadmapInput = z.infer<
  typeof GenerateUpskillingRoadmapInputSchema
>;

const GenerateUpskillingRoadmapOutputSchema = z.object({
  roadmap: z.string().describe('The generated upskilling roadmap.'),
});

export type GenerateUpskillingRoadmapOutput = z.infer<
  typeof GenerateUpskillingRoadmapOutputSchema
>;

export async function generateUpskillingRoadmap(
  input: GenerateUpskillingRoadmapInput
): Promise<GenerateUpskillingRoadmapOutput> {
  return generateUpskillingRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateUpskillingRoadmapPrompt',
  input: {schema: GenerateUpskillingRoadmapInputSchema},
  output: {schema: GenerateUpskillingRoadmapOutputSchema},
  prompt: `You are an AI career coach. Generate a personalized upskilling roadmap for a student based on their current skills and desired job role, including free resources from Coursera, YouTube, GeeksforGeeks, and Kaggle.

Current Skills: {{{currentSkills}}}
Desired Job Role: {{{desiredJobRole}}}

Roadmap:`,
});

const generateUpskillingRoadmapFlow = ai.defineFlow(
  {
    name: 'generateUpskillingRoadmapFlow',
    inputSchema: GenerateUpskillingRoadmapInputSchema,
    outputSchema: GenerateUpskillingRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
