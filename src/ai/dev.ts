import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-episode-clips.ts';
import '@/ai/flows/generate-episode-summary.ts';
import '@/ai/flows/generate-marketing-copy.ts';
import '@/ai/flows/process-episode.ts';
