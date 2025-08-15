'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating marketing copy variations for podcast episodes.
 *
 * It includes:
 * - generateMarketingCopy - A function that orchestrates the generation of marketing copy.
 * - GenerateMarketingCopyInput - The input type for the generateMarketingCopy function.
 * - GenerateMarketingCopyOutput - The output type for the generateMarketingCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketingCopyInputSchema = z.object({
  episodeTitle: z.string().describe('The title of the podcast episode.'),
  episodeSummary: z.string().describe('A brief summary of the podcast episode.'),
  transcript: z.string().describe('The full transcript of the podcast episode.'),
  brandVoice: z.string().describe('Description of the brand voice to use when generating marketing copy.'),
  targetAudience: z.string().describe('Description of the target audience for the podcast.'),
});
export type GenerateMarketingCopyInput = z.infer<typeof GenerateMarketingCopyInputSchema>;

const GenerateMarketingCopyOutputSchema = z.object({
  socialMediaPosts: z.array(z.string()).describe('An array of social media post variations.'),
  adCopy: z.array(z.string()).describe('An array of ad copy variations.'),
  blogPostIdeas: z.array(z.string()).describe('An array of blog post ideas.'),
});
export type GenerateMarketingCopyOutput = z.infer<typeof GenerateMarketingCopyOutputSchema>;

export async function generateMarketingCopy(input: GenerateMarketingCopyInput): Promise<GenerateMarketingCopyOutput> {
  return generateMarketingCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingCopyPrompt',
  input: {schema: GenerateMarketingCopyInputSchema},
  output: {schema: GenerateMarketingCopyOutputSchema},
  prompt: `You are a marketing expert specializing in creating compelling content for podcasts.

  Given the following podcast episode details, generate a variety of marketing copy options tailored for different channels.
  Consider the brand voice and target audience to ensure the copy resonates effectively.

  Episode Title: {{{episodeTitle}}}
  Episode Summary: {{{episodeSummary}}}
  Transcript: {{{transcript}}}
  Brand Voice: {{{brandVoice}}}
  Target Audience: {{{targetAudience}}}

  Generate:
  - 3 Social Media Posts (each should be short and engaging)
  - 3 Ad Copy Variations (focus on different angles and benefits)
  - 3 Blog Post Ideas (related to the episode content)

  Ensure the output is diverse and captures the essence of the episode.

  Output format: JSON
  `,
});

const generateMarketingCopyFlow = ai.defineFlow(
  {
    name: 'generateMarketingCopyFlow',
    inputSchema: GenerateMarketingCopyInputSchema,
    outputSchema: GenerateMarketingCopyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
