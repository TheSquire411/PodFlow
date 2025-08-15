
'use client';

import { useState, useEffect } from 'react';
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
import { useAuth } from '@/lib/auth';
import type { User } from 'firebase/auth';
import { getEpisodes, type Episode } from '@/lib/episodes';
import { Skeleton } from './ui/skeleton';

function EpisodeListSkeleton() {
    return (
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
            {[...Array(5)].map((_, i) => (
              <TableRow key={i}>
                <TableCell><Skeleton className="h-5 w-3/4" /></TableCell>
                <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                <TableCell className="text-right"><Skeleton className="h-8 w-16" /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
    )
}

export function EpisodeList() {
  const [user, setUser] = useState<User | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = useAuth(async (firebaseUser) => {
        setUser(firebaseUser);
        if (firebaseUser) {
            setLoading(true);
            const userEpisodes = await getEpisodes(firebaseUser);
            setEpisodes(userEpisodes);
            setLoading(false);
        } else {
            setEpisodes([]);
            setLoading(false);
        }
    });
    return () => unsubscribe();
  }, []);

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
       {loading ? <EpisodeListSkeleton /> : (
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
                        <Button variant="ghost" size="icon" disabled={episode.status === 'PROCESSING'}>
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
       )}
       {!loading && episodes.length === 0 && (
          <div className="text-center text-muted-foreground py-12">
            <p>You haven't uploaded any episodes yet.</p>
            <p>Click "Upload Episode" to get started.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
