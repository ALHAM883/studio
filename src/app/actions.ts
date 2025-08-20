"use server";

import { generateMemeCaption, type GenerateMemeCaptionInput } from "@/ai/flows/generate-meme-caption";

export async function handleGenerateCaptionAction(input: GenerateMemeCaptionInput) {
  try {
    const result = await generateMemeCaption(input);
    return { caption: result.caption, error: null };
  } catch (error) {
    console.error(error);
    // In a real app, you'd want to log this error to a monitoring service.
    return { caption: null, error: "Failed to generate caption. Please try again." };
  }
}
