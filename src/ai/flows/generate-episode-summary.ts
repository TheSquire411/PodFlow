'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a concise summary of a podcast episode.
 *
 * - generateEpisodeSummary - A function that generates a summary of a podcast episode.
 * - GenerateEpisodeSummaryInput - The input type for the generateEpisodeSummary function.
 * - GenerateEpisodeSummaryOutput - The return type for the generateEpisodeSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEpisodeSummaryInputSchema = z.object({
  episodeTranscript: z
    .string()
    .describe('The transcript of the podcast episode.'),
});
export type GenerateEpisodeSummaryInput = z.infer<typeof GenerateEpisodeSummaryInputSchema>;

const GenerateEpisodeSummaryOutputSchema = z.object({
  episodeSummary: z
    .string()
    .describe('A concise summary of the podcast episode.'),
});
export type GenerateEpisodeSummaryOutput = z.infer<typeof GenerateEpisodeSummaryOutputSchema>;

export async function generateEpisodeSummary(
  input: GenerateEpisodeSummaryInput
): Promise<GenerateEpisodeSummaryOutput> {
  return generateEpisodeSummaryFlow(input);
}

const generateEpisodeSummaryPrompt = ai.definePrompt({
  name: 'generateEpisodeSummaryPrompt',
  input: {schema: GenerateEpisodeSummaryInputSchema},
  output: {schema: GenerateEpisodeSummaryOutputSchema},
  prompt: `You are an expert podcast summarizer. Please provide a concise summary of the following podcast episode transcript. The summary should capture the key topics and be suitable for use as a podcast description.

Transcript: {{{episodeTranscript}}}`,
});

const generateEpisodeSummaryFlow = ai.defineFlow(
  {
    name: 'generateEpisodeSummaryFlow',
    inputSchema: GenerateEpisodeSummaryInputSchema,
    outputSchema: GenerateEpisodeSummaryOutputSchema,
  },
  async input => {
    const {output} = await generateEpisodeSummaryPrompt(input);
    return output!;
  }
);
