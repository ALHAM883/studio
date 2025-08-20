'use server';

/**
 * @fileOverview AI-powered meme caption generator.
 *
 * - generateMemeCaption - A function that generates a relevant and humorous caption for a meme.
 * - GenerateMemeCaptionInput - The input type for the generateMemeCaption function.
 * - GenerateMemeCaptionOutput - The return type for the generateMemeCaption function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMemeCaptionInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A meme image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  trendingTopic: z.string().describe('The current trending topic.'),
});
export type GenerateMemeCaptionInput = z.infer<typeof GenerateMemeCaptionInputSchema>;

const GenerateMemeCaptionOutputSchema = z.object({
  caption: z.string().describe('The generated meme caption.'),
});
export type GenerateMemeCaptionOutput = z.infer<typeof GenerateMemeCaptionOutputSchema>;

export async function generateMemeCaption(
  input: GenerateMemeCaptionInput
): Promise<GenerateMemeCaptionOutput> {
  return generateMemeCaptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMemeCaptionPrompt',
  input: {schema: GenerateMemeCaptionInputSchema},
  output: {schema: GenerateMemeCaptionOutputSchema},
  prompt: `You are a meme caption expert. Generate a funny and engaging caption for the provided meme, considering the image content and the current trending topic.

Trending Topic: {{{trendingTopic}}}
Image: {{media url=imageDataUri}}

Caption:`, //Just output the caption, no extra words
});

const generateMemeCaptionFlow = ai.defineFlow(
  {
    name: 'generateMemeCaptionFlow',
    inputSchema: GenerateMemeCaptionInputSchema,
    outputSchema: GenerateMemeCaptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
