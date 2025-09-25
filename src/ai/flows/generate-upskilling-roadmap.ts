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
  roadmap: z.string().describe('The generated upskilling roadmap in Markdown format.'),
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
  prompt: `You are an expert AI career coach. Your task is to generate a detailed, step-by-step upskilling roadmap for a student.

The roadmap should be structured clearly with milestones and estimated timelines for each step. For each skill or topic, provide links to high-quality, free resources from platforms like Coursera, YouTube, GeeksforGeeks, official documentation, and Kaggle.

The output must be in Markdown format, making it easy to read and follow.

### Student's Information
- **Current Skills:** {{{currentSkills}}}
- **Desired Job Role:** {{{desiredJobRole}}}

### Your Task
Generate the personalized upskilling roadmap now. Structure it with clear headings, bullet points for steps, and include estimated timelines (e.g., "Time to master: 2-3 weeks"). Ensure all links are for free resources.`,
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
