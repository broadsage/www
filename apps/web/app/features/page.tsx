import { Cpu, Database, GitBranch, Globe, Layers, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Badge, Card, CardDescription, CardHeader, CardTitle } from '@broadsage/ui';

const FEATURES = [
  {
    icon: GitBranch,
    title: 'Zero-Downtime Git Deploys',
    description: 'Push to main or open a PR—Broadsage builds with Nixpacks or Docker and swaps containers with zero downtime.',
  },
  {
    icon: Database,
    title: 'One-Click Databases & S3 Backups',
    description: 'Deploy Postgres, MySQL, Redis, and MongoDB with automated encrypted backups to any S3-compatible bucket.',
  },
  {
    icon: Globe,
    title: 'Multi-Server Clusters',
    description: 'Attach any Ubuntu/Debian VPS or bare-metal node over SSH and manage everything from one dashboard.',
  },
  {
    icon: Layers,
    title: 'Docker Compose Native',
    description: 'Run full multi-container stacks with shared internal networking and persistent volumes.',
  },
  {
    icon: Cpu,
    title: 'Live Logs & Metrics',
    description: 'Inspect real-time container logs, CPU, memory, and disk usage without external agents.',
  },
  {
    icon: ShieldCheck,
    title: 'Automatic TLS & RBAC',
    description: 'Traefik-powered Let’s Encrypt certificates, custom domains, and team role permissions out of the box.',
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12 w-full">
        <div className="max-w-2xl space-y-3">
          <Badge variant="secondary" className="font-mono text-xs">
            Platform Capabilities
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Built for Production Workloads.
          </h1>
          <p className="text-muted-foreground">
            Everything you need to deploy, scale, and monitor applications on your own infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader className="space-y-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <CardTitle className="text-lg">{title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
