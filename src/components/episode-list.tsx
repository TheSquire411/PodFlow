import Link from 'next/link'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MoreVertical } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { episodes } from '@/lib/mock-data'

export function EpisodeList() {
  const getBadgeVariant = (status: string) => {
    switch (status) {
      case 'PROCESSED':
        return 'default'
      case 'PROCESSING':
        return 'secondary'
      case 'ERROR':
        return 'destructive'
      default:
        return 'outline'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Your Episodes</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[60%]">Title</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {episodes.map((episode) => (
              <TableRow key={episode.id}>
                <TableCell className="font-medium">{episode.title}</TableCell>
                <TableCell>{episode.date}</TableCell>
                <TableCell>{episode.duration}</TableCell>
                <TableCell>
                  <Badge variant={getBadgeVariant(episode.status) as any}>
                    {episode.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {episode.status === 'PROCESSED' ? (
                     <Button variant="ghost" size="sm" asChild>
                       <Link href={`/episodes/${episode.id}`}>View</Link>
                     </Button>
                  ) : (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Retry</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
