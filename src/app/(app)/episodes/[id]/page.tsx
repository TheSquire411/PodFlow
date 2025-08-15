
'use client';

import { useState, useEffect } from 'react';
import { episodes, transcriptText } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { InteractiveTranscript } from '@/components/interactive-transcript';
import { MarketingContent } from '@/components/marketing-content';
import { Button } from '@/components/ui/button';
import { Share2 } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { SuggestEpisodeClipsOutput } from '@/ai/flows/suggest-episode-clips';
import { suggestEpisodeClips } from '@/ai/flows/suggest-episode-clips';
import type { GenerateMarketingCopyOutput } from '@/ai/flows/generate-marketing-copy';
import { generateMarketingCopy } from '@/ai/flows/generate-marketing-copy';

type Episode = (typeof episodes)[0];

export default function EpisodePage({ params }: { params: { id: string } }) {
  const [episode, setEpisode] = useState<Episode | undefined>(undefined);
  const [clips, setClips] = useState<SuggestEpisodeClipsOutput | null>(null);
  const [marketing, setMarketing] = useState<GenerateMarketingCopyOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentEpisode = episodes.find(ep => ep.id === params.id);
    if (!currentEpisode) {
      notFound();
      return;
    }
    setEpisode(currentEpisode);

    const fetchAiContent = async () => {
      setLoading(true);
      try {
        const [clipsResult, marketingResult] = await Promise.all([
          suggestEpisodeClips({ transcript: transcriptText }),
          generateMarketingCopy({
            transcript: transcriptText,
            episodeTitle: currentEpisode.title,
            episodeSummary: 'A summary would go here.', // Placeholder summary
            brandVoice: 'Witty and informative',
            targetAudience: 'Tech enthusiasts and developers',
          }),
        ]);
        setClips(clipsResult);
        setMarketing(marketingResult);
      } catch (error) {
        console.error("Failed to fetch AI content:", error);
        // Optionally, set an error state to show in the UI
      } finally {
        setLoading(false);
      }
    };

    fetchAiContent();
  }, [params.id]);

  if (!episode && !loading) {
     notFound();
  }
  
  if (!episode) {
    return (
       <div className="container mx-auto px-4 py-8 h-full flex flex-col">
          <PageHeader
            title="Loading..."
            description="Fetching episode details..."
          />
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 h-full flex flex-col">
      <PageHeader
        title={episode.title}
        description={`Episode from ${episode.date}`}
        actions={<Button variant="outline"><Share2 className="mr-2" /> Export</Button>}
      />
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
        <div className="lg:col-span-2">
            <InteractiveTranscript transcript={transcriptText} />
        </div>
        <div className="lg:col-span-1">
            <MarketingContent clips={clips} marketing={marketing} loading={loading} />
        </div>
      </main>
    </div>
  );
}
