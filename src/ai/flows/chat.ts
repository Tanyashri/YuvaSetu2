'use server';

/**
 * @fileOverview A simple chatbot flow.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {Content, MessageData, Part, roleToModelRole} from 'genkit';

const ChatInputSchema = z.object({
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        content: z.array(z.object({text: z.string()})),
      })
    )
    .optional(),
  message: z.string(),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.string();
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

const systemPrompt = `You are a helpful career assistant chatbot for the YuvaSetu Connect platform.
Your purpose is to assist users (students, employers, and admins) with their questions about the platform, job seeking, skill development, and hiring.
Be friendly, concise, and helpful.`;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const toPart = (message: string): Part => ({text: message});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async input => {
    const history: MessageData[] = input.history || [];
    
    // Add the new user message to the history
    const userMessage: MessageData = {
        role: 'user',
        content: [{text: input.message}]
    };
    const fullHistory = [...history, userMessage];

    const {output} = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      history: fullHistory,
      prompt: '', // Prompt is now part of the history
      system: systemPrompt,
    });

    return output?.text ?? 'Sorry, I am having trouble thinking right now.';
  }
);