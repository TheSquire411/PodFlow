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
import { suggestedClips, marketingCopy } from '@/lib/mock-data'
import { Clapperboard, FileText, Share2, Copy, Play } from 'lucide-react'

function formatTimestamp(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function MarketingContent() {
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
              <div className="space-y-4">
                {suggestedClips.map((clip, index) => (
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
            </ScrollArea>
          </TabsContent>
          <TabsContent value="written" className="flex-1 min-h-0 mt-4">
            <ScrollArea className="h-full pr-4">
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold font-headline mb-2">Show Notes</h3>
                        <div className="p-4 rounded-md bg-muted text-sm relative group">
                            <p>{marketingCopy.showNotes}</p>
                            <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="size-4"/></Button>
                        </div>
                    </div>
                    <Separator />
                    <div>
                        <h3 className="text-lg font-semibold font-headline mb-2">Social Media Posts</h3>
                        <div className="space-y-4">
                        {marketingCopy.socialMediaPosts.map((post, index) => (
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
                            {marketingCopy.blogPostIdeas.map((idea, index) => (
                                <li key={index} className="p-3 rounded-md bg-muted text-sm relative group">
                                    <span>{idea}</span>
                                    <Button variant="ghost" size="icon" className="absolute top-1/2 right-2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="size-4"/></Button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
