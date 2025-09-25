'use server';

/**
 * @fileOverview A flow to adjust the AI ruleset based on admin feedback.
 *
 * - adjustAIRulesetBasedOnAdminFeedback - A function that handles the AI ruleset adjustment process.
 * - AdjustAIRulesetBasedOnAdminFeedbackInput - The input type for the adjustAIRulesetBasedOnAdminFeedback function.
 * - AdjustAIRulesetBasedOnAdminFeedbackOutput - The return type for the adjustAIRulesetBasedOnAdminFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustAIRulesetBasedOnAdminFeedbackInputSchema = z.object({
  feedback: z.string().describe('Feedback from the admin on the AI job matching suggestions.'),
  currentRuleset: z.string().describe('The current ruleset used by the AI.'),
});
export type AdjustAIRulesetBasedOnAdminFeedbackInput = z.infer<typeof AdjustAIRulesetBasedOnAdminFeedbackInputSchema>;

const AdjustAIRulesetBasedOnAdminFeedbackOutputSchema = z.object({
  adjustedRuleset: z.string().describe('The adjusted ruleset based on the admin feedback.'),
});
export type AdjustAIRulesetBasedOnAdminFeedbackOutput = z.infer<typeof AdjustAIRulesetBasedOnAdminFeedbackOutputSchema>;

export async function adjustAIRulesetBasedOnAdminFeedback(
  input: AdjustAIRulesetBasedOnAdminFeedbackInput
): Promise<AdjustAIRulesetBasedOnAdminFeedbackOutput> {
  return adjustAIRulesetBasedOnAdminFeedbackFlow(input);
}

const adjustAIRulesetBasedOnAdminFeedbackPrompt = ai.definePrompt({
  name: 'adjustAIRulesetBasedOnAdminFeedbackPrompt',
  input: {schema: AdjustAIRulesetBasedOnAdminFeedbackInputSchema},
  output: {schema: AdjustAIRulesetBasedOnAdminFeedbackOutputSchema},
  prompt: `You are an AI ruleset adjustment expert. An admin has provided feedback on the current AI job matching suggestions. Your job is to adjust the ruleset based on the feedback.

Admin Feedback: {{{feedback}}}

Current Ruleset: {{{currentRuleset}}}

Adjusted Ruleset:`,
});

const adjustAIRulesetBasedOnAdminFeedbackFlow = ai.defineFlow(
  {
    name: 'adjustAIRulesetBasedOnAdminFeedbackFlow',
    inputSchema: AdjustAIRulesetBasedOnAdminFeedbackInputSchema,
    outputSchema: AdjustAIRulesetBasedOnAdminFeedbackOutputSchema,
  },
  async input => {
    const {output} = await adjustAIRulesetBasedOnAdminFeedbackPrompt(input);
    return output!;
  }
);
