import { episodes } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { InteractiveTranscript } from '@/components/interactive-transcript';
import { MarketingContent } from '@/components/marketing-content';
import { Button } from '@/components/ui/button';
import { Share2 } from 'lucide-react';
import { notFound } from 'next/navigation';

export default function EpisodePage({ params }: { params: { id: string } }) {
  const episode = episodes.find(ep => ep.id === params.id);

  if (!episode) {
    notFound();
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
            <InteractiveTranscript />
        </div>
        <div className="lg:col-span-1">
            <MarketingContent />
        </div>
      </main>
    </div>
  );
}
