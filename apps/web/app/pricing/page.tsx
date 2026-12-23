import { Check } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@broadsage/ui';

const TIERS = [
  {
    name: 'Self-Hosted',
    price: '$0',
    period: 'forever',
    badge: 'Open Source',
    description: 'Run Broadsage on your own VPS, bare-metal servers, or private cloud.',
    features: [
      'Unlimited apps & databases',
      'Git-push & Docker Compose deploys',
      'Automatic Let’s Encrypt SSL',
      'S3-compatible database backups',
    ],
    cta: 'Install Self-Hosted',
    href: '/#workflow',
    variant: 'outline' as const,
  },
  {
    name: 'Managed Cloud',
    price: '$19',
    period: '/ month',
    badge: 'Most Popular',
    description: 'Zero-ops global control plane with managed servers and team RBAC.',
    features: [
      'Everything in Self-Hosted',
      'Managed control plane & updates',
      'Multi-server cluster orchestration',
      'Real-time metrics & log retention',
    ],
    cta: 'Start Free Trial',
    href: '/contact',
    variant: 'default' as const,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    badge: 'SLA & VPC',
    description: 'Dedicated support, private VPC deployments, and custom compliance.',
    features: [
      'Everything in Managed Cloud',
      '99.99% uptime SLA',
      'SAML SSO & audit logs',
      'Dedicated Slack & architecture support',
    ],
    cta: 'Contact Sales',
    href: '/contact',
    variant: 'secondary' as const,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12 w-full">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="secondary" className="font-mono text-xs">
            Simple, Transparent Pricing
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Start Free. Scale Without Lock-In.
          </h1>
          <p className="text-muted-foreground">
            Self-host for free forever, or let Broadsage manage your control plane.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map((tier) => (
            <Card key={tier.name} className="flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <Badge variant={tier.variant === 'default' ? 'default' : 'outline'}>
                    {tier.badge}
                  </Badge>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black tracking-tight">{tier.price}</span>
                  {tier.period && (
                    <span className="text-sm text-muted-foreground">{tier.period}</span>
                  )}
                </div>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild variant={tier.variant} className="w-full">
                  <a href={tier.href}>{tier.cta}</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
