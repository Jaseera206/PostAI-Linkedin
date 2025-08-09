'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating LinkedIn post captions.
 *
 * - generateLinkedinCaption - An async function that takes a prompt and returns a LinkedIn post caption.
 * - GenerateLinkedinCaptionInput - The input type for the generateLinkedinCaption function, which is a prompt string.
 * - GenerateLinkedinCaptionOutput - The return type for the generateLinkedinCaption function, which is a caption string.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLinkedinCaptionInputSchema = z.object({
  prompt: z.string().describe('A prompt describing the topic of the LinkedIn post.'),
});
export type GenerateLinkedinCaptionInput = z.infer<typeof GenerateLinkedinCaptionInputSchema>;

const GenerateLinkedinCaptionOutputSchema = z.object({
  caption: z.string().describe('A relevant and engaging caption for the LinkedIn post.'),
});
export type GenerateLinkedinCaptionOutput = z.infer<typeof GenerateLinkedinCaptionOutputSchema>;

export async function generateLinkedinCaption(input: GenerateLinkedinCaptionInput): Promise<GenerateLinkedinCaptionOutput> {
  return generateLinkedinCaptionFlow(input);
}

const generateLinkedinCaptionPrompt = ai.definePrompt({
  name: 'generateLinkedinCaptionPrompt',
  input: {schema: GenerateLinkedinCaptionInputSchema},
  output: {schema: GenerateLinkedinCaptionOutputSchema},
  prompt: `You are a social media expert specializing in creating engaging LinkedIn posts.
  Generate a caption for a LinkedIn post based on the following prompt:
  {{{prompt}}}
  `,
});

const generateLinkedinCaptionFlow = ai.defineFlow(
  {
    name: 'generateLinkedinCaptionFlow',
    inputSchema: GenerateLinkedinCaptionInputSchema,
    outputSchema: GenerateLinkedinCaptionOutputSchema,
  },
  async input => {
    const {output} = await generateLinkedinCaptionPrompt(input);
    return output!;
  }
);
