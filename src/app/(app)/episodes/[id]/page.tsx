
'use client';

import { useState, useEffect } from 'react';
import { episodes, transcriptText } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { InteractiveTranscript } from '@/components/interactive-transcript';
import { MarketingContent } from '@/components/marketing-content';
import { Button } from '@/components/ui/button';
import { Share2 } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { ProcessEpisodeOutput } from '@/ai/flows/process-episode';
import { processEpisode } from '@/ai/flows/process-episode';


type Episode = (typeof episodes)[0];

export default function EpisodePage({ params }: { params: { id: string } }) {
  const [episode, setEpisode] = useState<Episode | undefined>(undefined);
  const [aiContent, setAiContent] = useState<ProcessEpisodeOutput | null>(null);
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
        const result = await processEpisode({
            transcript: transcriptText,
            episodeTitle: currentEpisode.title,
            brandVoice: 'Witty and informative',
            targetAudience: 'Tech enthusiasts and developers',
        });
        setAiContent(result);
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
            <MarketingContent clips={aiContent?.clips} marketing={aiContent?.marketing} loading={loading} />
        </div>
      </main>
    </div>
  );
}
