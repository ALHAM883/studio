'use server';

/**
 * @fileOverview AI-powered political meme caption generator.
 *
 * - generatePoliticalMemeCaption - A function that generates a relevant and humorous political caption for a meme.
 * - GeneratePoliticalMemeCaptionInput - The input type for the generatePoliticalMemeCaption function.
 * - GeneratePoliticalMemeCaptionOutput - The return type for the generatePoliticalMemeCaption function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePoliticalMemeCaptionInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A meme image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  trendingTopic: z.string().describe('The current trending political topic.'),
});
export type GeneratePoliticalMemeCaptionInput = z.infer<typeof GeneratePoliticalMemeCaptionInputSchema>;

const GeneratePoliticalMemeCaptionOutputSchema = z.object({
  caption: z.string().describe('The generated political meme caption.'),
});
export type GeneratePoliticalMemeCaptionOutput = z.infer<typeof GeneratePoliticalMemeCaptionOutputSchema>;

export async function generatePoliticalMemeCaption(
  input: GeneratePoliticalMemeCaptionInput
): Promise<GeneratePoliticalMemeCaptionOutput> {
  return generatePoliticalMemeCaptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePoliticalMemeCaptionPrompt',
  input: {schema: GeneratePoliticalMemeCaptionInputSchema},
  output: {schema: GeneratePoliticalMemeCaptionOutputSchema},
  prompt: `You are an expert in political satire. Generate a funny and engaging political comedy caption for the provided meme, considering the image content and the current trending political topic. The caption should be witty and satirical, but remain neutral and not favor any political party or ideology.

Trending Political Topic: {{{trendingTopic}}}
Image: {{media url=imageDataUri}}

Caption:`, //Just output the caption, no extra words
});

const generatePoliticalMemeCaptionFlow = ai.defineFlow(
  {
    name: 'generatePoliticalMemeCaptionFlow',
    inputSchema: GeneratePoliticalMemeCaptionInputSchema,
    outputSchema: GeneratePoliticalMemeCaptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
