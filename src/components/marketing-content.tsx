
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import type { SuggestEpisodeClipsOutput } from '@/ai/flows/suggest-episode-clips'
import type { GenerateMarketingCopyOutput } from '@/ai/flows/generate-marketing-copy'
import { Clapperboard, FileText, Share2, Copy, Play } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'

function formatTimestamp(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.round(seconds % 60);
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

interface MarketingContentProps {
  clips: SuggestEpisodeClipsOutput | null;
  marketing: GenerateMarketingCopyOutput | null;
  loading: boolean;
}

function LoadingSkeleton() {
    return (
        <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full mt-2" />
                    </CardHeader>
                    <CardFooter>
                         <Skeleton className="h-9 w-24" />
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}

function WrittenContentLoadingSkeleton() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold font-headline mb-2">Show Notes</h3>
                <Skeleton className="h-24 w-full" />
            </div>
            <Separator />
            <div>
                <h3 className="text-lg font-semibold font-headline mb-2">Social Media Posts</h3>
                <div className="space-y-4">
                     {[...Array(3)].map((_, i) =>  <Skeleton key={i} className="h-16 w-full" />)}
                </div>
            </div>
             <Separator />
            <div>
                <h3 className="text-lg font-semibold font-headline mb-2">Blog Post Ideas</h3>
                <div className="space-y-2">
                     {[...Array(3)].map((_, i) =>  <Skeleton key={i} className="h-10 w-full" />)}
                </div>
            </div>
        </div>
    )
}

export function MarketingContent({ clips, marketing, loading }: MarketingContentProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">AI-Generated Content</CardTitle>
        <CardDescription>
          Use these smart suggestions as a starting point.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 min-h-0">
        <Tabs defaultValue="clips" className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="clips">
              <Clapperboard className="mr-2" /> Clips
            </TabsTrigger>
            <TabsTrigger value="written">
              <FileText className="mr-2" /> Written
            </TabsTrigger>
          </TabsList>
          <TabsContent value="clips" className="flex-1 min-h-0 mt-4">
            <ScrollArea className="h-full pr-4">
              {loading ? <LoadingSkeleton /> : (
                <div className="space-y-4">
                  {clips?.clips.map((clip, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="text-lg font-headline">
                          Clip {index + 1}: {formatTimestamp(clip.startTime)} - {formatTimestamp(clip.endTime)}
                        </CardTitle>
                        <CardDescription>{clip.reason}</CardDescription>
                      </CardHeader>
                      <CardFooter>
                        <Button variant="outline" size="sm">
                          <Play className="mr-2 size-4" /> Preview
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
          <TabsContent value="written" className="flex-1 min-h-0 mt-4">
            <ScrollArea className="h-full pr-4">
                {loading ? <WrittenContentLoadingSkeleton /> : (
                  <div className="space-y-6">
                      <div>
                          <h3 className="text-lg font-semibold font-headline mb-2">Show Notes</h3>
                           <div className="p-4 rounded-md bg-muted text-sm relative group">
                               <p>{marketing?.adCopy[0] || 'No show notes generated.'}</p>
                               <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="size-4"/></Button>
                           </div>
                      </div>
                      <Separator />
                      <div>
                          <h3 className="text-lg font-semibold font-headline mb-2">Social Media Posts</h3>
                          <div className="space-y-4">
                          {marketing?.socialMediaPosts.map((post, index) => (
                              <div key={index} className="p-4 rounded-md bg-muted text-sm relative group">
                                  <p>{post}</p>
                                  <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="size-4"/></Button>
                              </div>
                          ))}
                          </div>
                      </div>
                      <Separator />
                       <div>
                          <h3 className="text-lg font-semibold font-headline mb-2">Blog Post Ideas</h3>
                          <ul className="space-y-2">
                              {marketing?.blogPostIdeas.map((idea, index) => (
                                  <li key={index} className="p-3 rounded-md bg-muted text-sm relative group">
                                      <span>{idea}</span>
                                      <Button variant="ghost" size="icon" className="absolute top-1/2 right-2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="size-4"/></Button>
                                  </li>
                              ))}
                          </ul>
                      </div>
                  </div>
                )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
