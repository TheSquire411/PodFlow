import { PageHeader } from '@/components/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function SettingsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Settings"
        description="Manage your account, brand, and subscription."
      />
      <main>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Coming Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              This is where you'll be able to manage your Stripe subscription,
              update your Brand Kit for AI generation, and adjust your account
              settings.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
