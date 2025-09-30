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
import {MessageData, Part} from 'genkit';

function toPart(message: string | Part | (string | Part)[]): Part {
  if (typeof message === 'string') {
    return {text: message};
  }
  if (!Array.isArray(message)) {
    return message;
  }
  const parts: Part[] = message.map(p => {
    if (typeof p === 'string') {
      return {text: p};
    }
    return p;
  });
  return parts.length === 1 ? parts[0] : {text: parts.map(p => p.text).join('')};
}

const ChatInputSchema = z.object({
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        parts: z.array(z.any()),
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

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async input => {
    const history: MessageData[] = (input.history || []).map(message => ({
      role: message.role,
      content: message.parts.map(part => toPart(part.text!)),
    }));

    const {output} = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      history,
      prompt: input.message,
      system: systemPrompt,
    });

    return output?.text() ?? 'Sorry, I am having trouble thinking right now.';
  }
);
