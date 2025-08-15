
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

interface InteractiveTranscriptProps {
  transcript: string;
}

export function InteractiveTranscript({ transcript }: InteractiveTranscriptProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Interactive Director Transcript</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <Textarea
          defaultValue={transcript}
          className="h-full resize-none text-base leading-relaxed"
          aria-label="Episode Transcript"
        />
      </CardContent>
    </Card>
  )
}
