'use server';

/**
 * @fileOverview A flow that suggests engaging clips from a podcast episode transcript.
 *
 * - suggestEpisodeClips - A function that suggests engaging clips from a podcast episode transcript.
 * - SuggestEpisodeClipsInput - The input type for the suggestEpisodeClips function.
 * - SuggestEpisodeClipsOutput - The return type for the suggestEpisodeClips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestEpisodeClipsInputSchema = z.object({
  transcript: z
    .string()
    .describe('The transcript of the podcast episode.'),
});
export type SuggestEpisodeClipsInput = z.infer<typeof SuggestEpisodeClipsInputSchema>;

const SuggestEpisodeClipsOutputSchema = z.object({
  clips: z.array(
    z.object({
      startTime: z.number().describe('The start time of the clip in seconds.'),
      endTime: z.number().describe('The end time of the clip in seconds.'),
      reason: z.string().describe('The reason why this clip was suggested.'),
    })
  ).describe('The suggested clips from the podcast episode.'),
});
export type SuggestEpisodeClipsOutput = z.infer<typeof SuggestEpisodeClipsOutputSchema>;

export async function suggestEpisodeClips(input: SuggestEpisodeClipsInput): Promise<SuggestEpisodeClipsOutput> {
  return suggestEpisodeClipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEpisodeClipsPrompt',
  input: {schema: SuggestEpisodeClipsInputSchema},
  output: {schema: SuggestEpisodeClipsOutputSchema},
  prompt: `You are an AI assistant that helps podcasters identify engaging clips from their episodes.\n\n  Given the following podcast transcript, suggest 3-5 short clips (no more than 60 seconds each) that would be good for sharing on social media to promote the episode.  Each clip should have a start time, end time (in seconds), and a reason why it was selected. The startTime and endTime should correspond to the start and end points of the clips within the transcript.\n\n  Transcript: {{{transcript}}}`,
});

const suggestEpisodeClipsFlow = ai.defineFlow(
  {
    name: 'suggestEpisodeClipsFlow',
    inputSchema: SuggestEpisodeClipsInputSchema,
    outputSchema: SuggestEpisodeClipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
