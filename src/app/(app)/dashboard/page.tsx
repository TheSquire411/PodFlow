import { PageHeader } from '@/components/page-header'
import { UploadDialog } from '@/components/upload-dialog'
import { EpisodeList } from '@/components/episode-list'

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Dashboard"
        description="Here's a list of your recent podcast episodes."
        actions={<UploadDialog />}
      />
      <main>
        <EpisodeList />
      </main>
    </div>
  )
}
