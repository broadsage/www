import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  CodeBlock,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@broadsage/ui';

const ENTERPRISE_PILLARS = [
  {
    tag: 'AI-NATIVE INFRASTRUCTURE',
    title: 'Deploy AI agents, models, and GPU workloads',
    description:
      'Run vLLM, Ollama, and autonomous agent pipelines on dedicated GPUs or hybrid clouds with built-in AI gateway routing.',
    metric: 'Sub-50ms inference routing',
    icon: Zap,
  },
  {
    tag: 'AUTONOMOUS OPERATIONS',
    title: 'AI-assisted diagnostics & zero-YAML shipping',
    description:
      'Broadsage AI analyzes build failures, predicts resource spikes, and auto-tunes container scaling across every team.',
    metric: '10x faster incident recovery',
    icon: Layers,
  },
  {
    tag: 'SOVEREIGN & ZERO-TRUST',
    title: 'Keep models, data, and secrets under your control',
    description:
      'Deploy identical AI and app workloads across AWS, Hetzner, or on-prem data centers with automated TLS and RBAC.',
    metric: 'Zero vendor lock-in',
    icon: ShieldCheck,
  },
];

const ARCHITECTURE_NODES = [
  {
    layer: '01 · EDGE & AI GATEWAY',
    title: 'Global Anycast, Auto-TLS & LLM Routing',
    detail: 'Traefik-powered ingress, semantic rate-limiting, zero-downtime swaps, and instant rollbacks.',
    icon: Network,
  },
  {
    layer: '02 · CONTROL PLANE',
    title: 'Broadsage AI Orchestrator',
    detail: 'Unified API, Git webhooks, Nixpacks/Docker builds, and AI-assisted anomaly detection.',
    icon: Cpu,
  },
  {
    layer: '03 · DATA & VECTOR STORAGE',
    title: 'Managed Stateful & Vector Services',
    detail: 'One-click Postgres + pgvector, Redis, MySQL, and MongoDB with encrypted S3-compatible backups.',
    icon: Database,
  },
];

const DEPLOYMENTS = [
  { name: 'broadsage-ai-agent', branch: 'main', status: 'Running', cpu: 'GPU 42%', mem: '4.2 GB', region: 'fra-01' },
  { name: 'web-storefront', branch: 'prod', status: 'Running', cpu: '8%', mem: '185 MB', region: 'iad-02' },
  { name: 'postgres-pgvector', branch: 'v16.4', status: 'Healthy', cpu: '4%', mem: '512 MB', region: 'fra-01' },
];

const FAQS = [
  {
    id: 'self-host',
    q: 'Can I self-host Broadsage on my own VPS or cloud?',
    a: 'Yes. Install Broadsage on any Linux server in under a minute with a single command—zero vendor lock-in.',
  },
  {
    id: 'databases',
    q: 'Which databases and backups are supported?',
    a: 'Postgres, MySQL, MariaDB, MongoDB, and Redis are supported out of the box with automated S3-compatible backups.',
  },
  {
    id: 'pricing',
    q: 'Is Broadsage free and open source?',
    a: 'Yes. The self-hosted platform is free and open source. Managed Cloud and Enterprise Support plans are available for teams.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Bold Editorial Hero (Accenture-inspired dark canvas) */}
        <section className="relative overflow-hidden bg-[#09090b] text-white border-b border-white/10">
          <div className="pointer-events-none absolute inset-0 bg-hero-glow opacity-90" />
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-25 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_50%,transparent_100%)]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Massive Staggered Display Typography */}
              <div className="lg:col-span-8 space-y-2 select-none">
                <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight leading-[0.95] uppercase">
                  <span className="block">SHIP BOLD</span>
                  <span className="block sm:pl-16 lg:pl-28">
                    SCALE <span className="text-primary">BEYOND</span>
                  </span>
                </h1>
              </div>

              {/* Right Editorial Callout */}
              <div className="lg:col-span-4 space-y-5 pb-1">
                <div className="w-8 h-1 bg-primary" />
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
                  AI-native cloud, owned by you
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  In the AI era, infrastructure must be autonomous and sovereign.
                  Broadsage combines an AI-assisted control plane with open-source
                  orchestration to deploy apps, agents, and GPUs anywhere.
                </p>
                <a
                  href="/features"
                  className="inline-flex items-center gap-3 text-sm font-semibold text-white group"
                >
                  <span>See what we do</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center bg-primary text-white transition-transform group-hover:translate-x-1">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>

            {/* Control Plane Showcase + CLI */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">
                    Deploy in under 60 seconds
                  </p>
                  <h3 className="text-2xl font-bold tracking-tight text-white">
                    From bare server to AI ready cloud in one command
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Bootstrap your control plane on any Linux VPS, bare-metal
                    machine, or GPU cluster with zero Kubernetes boilerplate.
                  </p>
                </div>

                <CodeBlock
                  language="bash"
                  code="curl -sSL https://get.broadsage.com | sh"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <Button size="lg" asChild>
                    <a href="/contact">
                      Book Enterprise Demo <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="ghost"
                    className="border border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                    asChild
                  >
                    <a href="/pricing">View Pricing</a>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative rounded-2xl border border-white/10 bg-[#0d0d10] p-6 shadow-2xl overflow-hidden">
                  <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />

                  <div className="relative space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                          Global AI &amp; Edge Platform
                        </p>
                        <h4 className="text-sm font-semibold text-white">
                          Unified Multi-Region Control Plane
                        </h4>
                      </div>
                      <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
                        Mesh Synced · 14ms
                      </span>
                    </div>

                    {/* Visual Topology Nodes */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <Cpu className="h-4 w-4 text-primary" />
                          <span className="font-mono text-[10px] text-emerald-400">ACTIVE</span>
                        </div>
                        <div className="text-sm font-semibold text-white">fra-01 · GPU</div>
                        <p className="font-mono text-[11px] text-zinc-400">
                          8x H100 · vLLM Inference
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <Globe className="h-4 w-4 text-zinc-300" />
                          <span className="font-mono text-[10px] text-emerald-400">12ms</span>
                        </div>
                        <div className="text-sm font-semibold text-white">iad-02 · Edge</div>
                        <p className="font-mono text-[11px] text-zinc-400">
                          Anycast TLS · 14.2k req/s
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <Database className="h-4 w-4 text-zinc-300" />
                          <span className="font-mono text-[10px] text-emerald-400">SYNCED</span>
                        </div>
                        <div className="text-sm font-semibold text-white">sin-01 · Data</div>
                        <p className="font-mono text-[11px] text-zinc-400">
                          Postgres + pgvector · S3
                        </p>
                      </div>
                    </div>

                    {/* Bottom Capability Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10 font-mono text-[11px] text-zinc-400">
                      <span>Sovereign Control Plane · Zero Cloud Tax</span>
                      <span className="text-zinc-300">AI-Assisted Auto-Healing</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Positioning Statement (Above Enterprise Solutions) */}
        <section className="border-b border-border/60 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                  The enterprise control plane for AI Native and hybrid cloud workloads.
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Global engineering organizations rely on{' '}
                  <a href="/features" className="text-primary underline underline-offset-4 hover:opacity-80">
                    Broadsage Unified Control Plane
                  </a>{' '}
                  to standardize application delivery, autonomous AI agents, and GPU
                  orchestration across private data centers, bare-metal, and
                  multi-cloud—with built-in zero-trust governance.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl bg-[#111113] text-white border border-white/10 p-6 shadow-xl space-y-5">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/20 blur-2xl" />
                  <div className="relative space-y-1">
                    <p className="text-base font-semibold tracking-tight text-white">
                      Enterprise grade sovereignty without Kubernetes.
                    </p>
                    <p className="font-mono text-xs text-zinc-400">
                      Apache-2.0 · Self Hosted or Managed Cloud
                    </p>
                  </div>

                  <div className="relative grid grid-cols-3 gap-2.5">
                    <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                      <div className="text-xl font-bold text-primary">&lt; 60s</div>
                      <div className="font-mono text-[11px] text-zinc-400">Bootstrap</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                      <div className="text-xl font-bold text-white">99.99%</div>
                      <div className="font-mono text-[11px] text-zinc-400">SLA-Ready</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                      <div className="text-xl font-bold text-white">Zero</div>
                      <div className="font-mono text-[11px] text-zinc-400">Lock-In</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border/80 border-t-2 border-t-primary bg-card px-6 py-5 shadow-lg shadow-black/[0.04] dark:shadow-black/30">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-primary shrink-0" />
                <p className="text-base sm:text-lg font-semibold tracking-tight">
                  Own your foundation. Ship AI and apps anywhere.
                </p>
              </div>
              <a
                href="/features"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary hover:underline underline-offset-4 shrink-0"
              >
                Explore Architecture <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Open Ecosystem Showcase */}
        <section className="border-b border-border/60 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                  Open source that works on your terms
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Broadsage is built in the open on an Apache-2.0 giving
                  engineering teams full visibility into every line of orchestration
                  code. Inspect, extend, and self host our control plane on your
                  own hardware, or pair it with Broadsage Managed Cloud for
                  enterprise SLAs without ever surrendering ownership.
                </p>
                <div>
                  <Button size="lg" className="rounded-full px-7" asChild>
                    <a href="/features">
                      Explore our open stack <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* Layered Geometric Graphic Frame */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-md">
                  <div className="rounded-3xl border border-primary/20 bg-primary/5 p-6 sm:p-8">
                    <div className="rounded-2xl bg-[#111113] text-white p-6 shadow-xl border border-white/10 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-primary">APACHE-2.0</span>
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      </div>
                      <div className="text-lg font-semibold">
                        100% Portable. Zero Lock-In.
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 font-mono text-xs text-zinc-300">
                        <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2">
                          OCI / Docker
                        </div>
                        <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2">
                          vLLM / Ollama
                        </div>
                        <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2">
                          Nixpacks
                        </div>
                        <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2">
                          Postgres + S3
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Perimeter Badges */}
                  <div className="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-card border border-border shadow-lg items-center justify-center text-primary">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <div className="hidden sm:flex absolute -right-5 top-10 h-12 w-12 rounded-full bg-card border border-border shadow-lg items-center justify-center text-primary">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div className="hidden sm:flex absolute right-12 -bottom-5 h-12 w-12 rounded-full bg-card border border-border shadow-lg items-center justify-center text-primary">
                    <Database className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hairline-Divided Enterprise Pillars */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-semibold tracking-wider text-primary">
                ENTERPRISE SOLUTIONS
              </p>
              <h2 className="text-3xl font-bold tracking-tight">
                Built for startups. Engineered for enterprise scale.
              </h2>
            </div>
            <Button variant="outline" asChild>
              <a href="/features">
                All Capabilities <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/60 rounded-2xl border border-border/60 bg-card/40">
            {ENTERPRISE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.tag} className="p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-primary">
                        {pillar.tag}
                      </span>
                      <Icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight">{pillar.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border/50 font-mono text-xs text-foreground/80">
                    {pillar.metric}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Reference Architecture */}
        <section className="border-y border-border/60 bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-2xl mb-12 space-y-2">
              <p className="font-mono text-xs font-semibold tracking-wider text-primary">
                REFERENCE ARCHITECTURE
              </p>
              <h2 className="text-3xl font-bold tracking-tight">
                A unified control plane from edge to database
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ARCHITECTURE_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <div key={node.layer} className="space-y-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold">
                      <Icon className="h-4 w-4" />
                      <span>{node.layer}</span>
                    </div>
                    <h3 className="text-lg font-semibold">{node.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Deployment Workflow */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">
              One workflow for every workload
            </h2>
            <p className="text-muted-foreground">
              Deploy web apps, multi-container Compose stacks, and managed
              databases from a unified control plane.
            </p>
          </div>

          <Tabs defaultValue="git" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="git">Git Deploy</TabsTrigger>
              <TabsTrigger value="compose">Docker Compose</TabsTrigger>
              <TabsTrigger value="db">Databases</TabsTrigger>
            </TabsList>

            <TabsContent value="git" className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Automatic builds with Nixpacks or Dockerfile, zero-downtime container swaps, and instant rollbacks.
              </p>
              <CodeBlock
                language="bash"
                code={`git push origin main\n# Broadsage builds, issues TLS, and routes traffic automatically`}
              />
            </TabsContent>

            <TabsContent value="compose" className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Paste or link your existing compose file with full environment variable and volume management.
              </p>
              <CodeBlock
                language="yaml"
                code={`services:\n  api:\n    image: ghcr.io/broadsage/api:latest\n    ports:\n      - "8080:8080"`}
              />
            </TabsContent>

            <TabsContent value="db" className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Isolated network volumes, connection strings, and scheduled S3-compatible snapshots.
              </p>
              <CodeBlock
                language="bash"
                code={`broadsage db create postgres --name prod-db --backup s3://backups`}
              />
            </TabsContent>
          </Tabs>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-10">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Bottom CTA */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-hero-glow p-8 sm:p-12 text-center space-y-5">
            <div className="flex items-center justify-center gap-2 text-xs font-mono text-primary">
              <Zap className="h-4 w-4" />
              <span>SELF-HOSTED OR MANAGED CLOUD</span>
              <Lock className="h-4 w-4" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">
              Ready to own your infrastructure?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Start self-hosting in under 60 seconds or talk to our team about
              Managed Cloud and Enterprise Support.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" asChild>
                <a href="/contact">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/features">Explore Features</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
