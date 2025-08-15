
import { PageHeader } from '@/components/page-header'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

const tiers = [
    {
        name: 'Free',
        price: '$0',
        description: 'Get started and explore the basic features.',
        features: [
            '2 episode uploads per month',
            'Basic AI content generation',
            'Community support',
        ],
        cta: 'Your Current Plan',
        current: true,
    },
    {
        name: 'Pro',
        price: '$29',
        description: 'For podcasters who want to grow their audience.',
        features: [
            'Unlimited episode uploads',
            'Advanced AI content generation',
            'Email support',
            'Detailed analytics',
        ],
        cta: 'Upgrade to Pro',
        current: false,
    }
]

export default function SettingsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Settings"
        description="Manage your account, brand, and subscription."
      />
      <main className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Subscription</CardTitle>
            <CardDescription>
              You are currently on the <strong>{tiers.find(t => t.current)?.name}</strong> plan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tiers.map((tier) => (
                    <Card key={tier.name} className={tier.current ? 'border-primary' : ''}>
                        <CardHeader>
                            <CardTitle className="font-headline">{tier.name}</CardTitle>
                            <CardDescription>{tier.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="text-3xl font-bold font-headline">
                                {tier.price} <span className="text-sm font-normal text-muted-foreground">/ month</span>
                            </div>
                            <ul className="space-y-2">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-2">
                                        <Check className="text-primary size-4" />
                                        <span className="text-muted-foreground">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" disabled={tier.current}>
                                {tier.cta}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle className="font-headline">Brand Kit</CardTitle>
             <CardDescription>
              Manage your brand settings for AI generation. (Coming Soon)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              This is where you'll be able to set a brand voice, target audience, and other parameters to guide the AI content generation.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
