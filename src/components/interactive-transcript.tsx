import { transcriptText } from '@/lib/mock-data'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

export function InteractiveTranscript() {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Interactive Director Transcript</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <Textarea
          defaultValue={transcriptText}
          className="h-full resize-none text-base leading-relaxed"
          aria-label="Episode Transcript"
        />
      </CardContent>
    </Card>
  )
}
