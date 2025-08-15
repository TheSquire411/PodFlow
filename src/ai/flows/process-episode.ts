'use server';

/**
 * @fileOverview This file defines a Genkit flow for processing a podcast episode.
 *
 * It includes:
 * - processEpisode - A function that orchestrates the generation of various content types.
 * - ProcessEpisodeInput - The input type for the processEpisode function.
 * - ProcessEpisodeOutput - The output type for the processEpisode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {
  suggestEpisodeClips,
  type SuggestEpisodeClipsOutput,
} from './suggest-episode-clips';
import {
  generateEpisodeSummary,
  type GenerateEpisodeSummaryOutput,
} from './generate-episode-summary';
import {
  generateMarketingCopy,
  type GenerateMarketingCopyOutput,
} from './generate-marketing-copy';

const ProcessEpisodeInputSchema = z.object({
  transcript: z.string().describe('The full transcript of the podcast episode.'),
  episodeTitle: z.string().describe('The title of the podcast episode.'),
  brandVoice: z
    .string()
    .optional()
    .describe('Description of the brand voice to use for marketing copy.'),
  targetAudience: z
    .string()
    .optional()
    .describe('Description of the target audience for the podcast.'),
});
export type ProcessEpisodeInput = z.infer<typeof ProcessEpisodeInputSchema>;

export const ProcessEpisodeOutputSchema = z.object({
  clips: z.custom<SuggestEpisodeClipsOutput>().optional(),
  summary: z.custom<GenerateEpisodeSummaryOutput>().optional(),
  marketing: z.custom<GenerateMarketingCopyOutput>().optional(),
});
export type ProcessEpisodeOutput = z.infer<typeof ProcessEpisodeOutputSchema>;

const contentGeneratorTool = ai.defineTool(
  {
    name: 'contentGenerator',
    description:
      'A tool to generate different types of content for a podcast episode based on its transcript. You can generate suggested clips, an episode summary, and marketing copy.',
    inputSchema: z.object({
      generateClips: z
        .boolean()
        .describe('Whether to generate suggested clips.'),
      generateSummary: z
        .boolean()
        .describe('Whether to generate an episode summary.'),
      generateMarketing: z
        .boolean()
        .describe('Whether to generate marketing copy.'),
    }),
    outputSchema: ProcessEpisodeOutputSchema,
  },
  async (input, context) => {
    // This tool will call the other flows based on the LLM's decision.
    // The context contains the original inputs to the main flow.
    const flowInput = context?.flow.input as ProcessEpisodeInput;
    const output: ProcessEpisodeOutput = {};

    const promises = [];
    if (input.generateClips) {
      promises.push(
        suggestEpisodeClips({transcript: flowInput.transcript}).then(
          res => (output.clips = res)
        )
      );
    }
    if (input.generateSummary) {
      promises.push(
        generateEpisodeSummary({episodeTranscript: flowInput.transcript}).then(
          res => (output.summary = res)
        )
      );
    }
    if (input.generateMarketing) {
      const summary =
        output.summary?.episodeSummary ||
        (await generateEpisodeSummary({
          episodeTranscript: flowInput.transcript,
        })).episodeSummary;

      promises.push(
        generateMarketingCopy({
          transcript: flowInput.transcript,
          episodeTitle: flowInput.episodeTitle,
          episodeSummary: summary,
          brandVoice:
            flowInput.brandVoice || 'Witty, informative, and engaging.',
          targetAudience:
            flowInput.targetAudience ||
            'A general audience interested in technology and creativity.',
        }).then(res => (output.marketing = res))
      );
    }

    await Promise.all(promises);
    return output;
  }
);

const processEpisodeFlow = ai.defineFlow(
  {
    name: 'processEpisodeFlow',
    inputSchema: ProcessEpisodeInputSchema,
    outputSchema: ProcessEpisodeOutputSchema,
  },
  async input => {
    const llmResponse = await ai.generate({
      prompt: `An episode titled "${input.episodeTitle}" has been uploaded. Based on this title and the provided transcript, decide what content is most appropriate to generate. For most episodes, you should generate all available content types.`,
      tools: [contentGeneratorTool],
      model: 'googleai/gemini-2.0-flash',
    });

    const toolRequest = llmResponse.toolRequest();
    if (toolRequest) {
      const toolResponse = await toolRequest.run();
      return toolResponse as ProcessEpisodeOutput;
    }

    // Fallback if the model doesn't use the tool
    return {
      clips: await suggestEpisodeClips({transcript: input.transcript}),
    };
  }
);

export async function processEpisode(
  input: ProcessEpisodeInput
): Promise<ProcessEpisodeOutput> {
  return processEpisodeFlow(input);
}
