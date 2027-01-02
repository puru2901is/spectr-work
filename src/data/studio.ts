export type ColorTone = 'indigo' | 'coral' | 'sky' | 'emerald' | 'amber' | 'teal';

export type ShowcaseItem = {
  id: string;
  label: string;
  subtitle: string;
  tag: string;
  tone: ColorTone;
  image: string;
  href: string;
  external?: boolean;
};

export type ServiceItem = {
  id: string;
  title: string;
  timeline: string;
  scopeLabel: string;
  summary: string;
  tags: string;
  tone: ColorTone;
  deliverables: string[];
  image: string;
  imageCaption: string;
  icon: 'mcp' | 'rescue' | 'mvp' | 'architect';
};

export type WorkItem = {
  eyebrow: string;
  domain: string;
  title: string;
  description: string;
  tone: ColorTone;
  image: string;
  href: string;
  cta: string;
  external?: boolean;
  isVideo?: boolean;
};

export type PillarItem = {
  title: string;
  body: string;
  tone: ColorTone;
  icon: 'craft' | 'async' | 'speed' | 'direct';
};

export type FaqGroup = {
  id: string;
  label: string;
  items: { q: string; a: string }[];
};

export const studioMeta = {
  name: 'spectr',
  email: 'hello@spectr.work',
  briefMailto:
    'mailto:hello@spectr.work?subject=Project%20brief%20for%20spectr&body=Hi%20spectr%20team%2C%0A%0A1.%20What%20are%20you%20building%3F%0A%0A2.%20What%20is%20blocking%20launch%20or%20scale%3F%0A%0A3.%20Target%20timeline%3F%0A',
  bookingUrl: 'https://calendar.app.google/j3aeUyKCsPUjut2QA',
  links: {
    upcite: 'https://www.upcite.co/?utm_source=spectr&utm_medium=site',
    runbyte: 'https://runbyte.tech/?utm_source=spectr&utm_medium=site',
    youtube: 'https://www.youtube.com/@BlogYourCode',
    medium: 'https://medium.com/@puru2901is',
  },
};

export const heroShowcase: ShowcaseItem[] = [
  {
    id: 'upcite',
    label: 'UpCite',
    subtitle: 'AI SEO & AEO Automation Platform',
    tag: 'Own Product',
    tone: 'indigo',
    image: '/images/showcase/upcite-showcase.jpg',
    href: '#work',
  },
  {
    id: 'mcp',
    label: 'Remote MCP Servers',
    subtitle: 'FastMCP · Docker · Auth & Cost Caps',
    tag: 'AI Workflows',
    tone: 'sky',
    image: '/images/showcase/diagram-mcp.svg',
    href: '#services',
  },
  {
    id: 'runbyte',
    label: 'RunByte',
    subtitle: '240+ Founders · Reddit Lead Engine',
    tag: 'Own Product',
    tone: 'coral',
    image: '/images/showcase/runbyte-showcase.jpg',
    href: '#work',
  },
  {
    id: 'rescue',
    label: 'Prototype to Production',
    subtitle: 'Hardening Cursor & Lovable MVPs',
    tag: 'Audit & Fix',
    tone: 'emerald',
    image: '/images/showcase/production-rescue.jpg',
    href: '#services',
  },
  {
    id: 'vectors',
    label: 'RAG & Vector Infra',
    subtitle: 'AWS S3 Vectors · Qdrant · OpenSearch',
    tag: 'Cloud AI',
    tone: 'amber',
    image: '/images/showcase/diagram-rag.svg',
    href: '#services',
  },
  {
    id: 'systems',
    label: 'Distributed Systems',
    subtitle: 'Kafka · ClickHouse · ECS Observability',
    tag: 'Deep Engineering',
    tone: 'teal',
    image: '/images/showcase/diagram-kafka.svg',
    href: '#work',
  },
];

export const services: ServiceItem[] = [
  {
    id: 'rescue',
    title: 'Prototype-to-Production Rescue',
    timeline: '1–2 weeks',
    scopeLabel: 'Fixed scope',
    summary:
      'Hands-on audit and hardening for Cursor, Lovable, or early-stage MVPs stuck on auth, Postgres migrations, billing webhooks, or security.',
    tags: 'Audit · Auth · Postgres · Billing',
    deliverables: [
      'Full codebase, schema, auth & security audit + 15-min Loom walkthrough',
      'Hands-on GitHub PRs fixing your top 3 production blockers',
      'Prioritized architecture roadmap for clean scaling after launch',
    ],
    image: '/images/showcase/production-rescue.jpg',
    imageCaption: 'Hardening prototypes into production-safe software',
    icon: 'rescue',
  },
  {
    id: 'ai-mcp',
    title: 'AI Workflows & Custom MCP Servers',
    timeline: '2–4 weeks',
    scopeLabel: 'Fixed scope',
    summary:
      'Production remote MCP servers, RAG pipelines, and agentic workflows engineered with retries, evals, and strict LLM cost guardrails.',
    tags: 'FastMCP · Docker · S3 Vectors · AWS',
    deliverables: [
      'Remote FastMCP server or agent workflow deployed on your cloud',
      'Auth, rate limiting, dead-letter retries, and token cost metering',
      'Clean repository, runbooks, and full async Loom handoff',
    ],
    image: '/images/showcase/diagram-mcp.svg',
    imageCaption: 'Production MCP & agentic pipeline architecture',
    icon: 'mcp',
  },
  {
    id: 'mvp',
    title: 'Production AI SaaS MVP',
    timeline: '4+ weeks',
    scopeLabel: 'Custom scope',
    summary:
      'Go from product spec to a deployed, monetizable v1 SaaS on your own infrastructure, built with the same reliability we run in production.',
    tags: '0 → 1 · Full Stack · Cloud Deploy',
    deliverables: [
      'Auth, Postgres schema, subscription billing, workers, and core AI engine',
      'Deployed directly to your AWS / Vercel accounts with CI checks',
      '100% IP and repository ownership from commit one',
    ],
    image: '/images/showcase/upcite-showcase.jpg',
    imageCaption: 'End-to-end SaaS architecture built for paying users',
    icon: 'mvp',
  },
  {
    id: 'architect',
    title: 'Fractional Lead Architect',
    timeline: 'Monthly · async',
    scopeLabel: 'Retainer',
    summary:
      'Ongoing senior engineering oversight: async PR reviews, distributed backend scaling (Kafka, ClickHouse, AWS), and one weekly sync.',
    tags: 'Async Slack/Loom · PR Reviews · Scale',
    deliverables: [
      'Async architecture & PR reviews in GitHub, Linear, and Loom',
      'Database, queue, vector search, and cloud cost optimization',
      'One focused weekly sync in US East morning / EU afternoon',
    ],
    image: '/images/showcase/diagram-kafka.svg',
    imageCaption: 'Observability, idempotency, and backend scale tuning',
    icon: 'architect',
  },
];

export const featuredWork: WorkItem[] = [
  {
    eyebrow: 'Our own product',
    domain: 'upcite.co',
    title: 'UpCite: AI SEO & AEO Automation',
    description:
      'Researches buyer keywords, writes source-checked articles, and publishes automatically on customer domains with metered AI pipelines and billing.',
    tone: 'indigo',
    image: '/images/showcase/upcite-showcase.jpg',
    href: studioMeta.links.upcite,
    cta: 'Visit UpCite',
    external: true,
  },
  {
    eyebrow: 'Our own product',
    domain: 'runbyte.tech · 240+ founders',
    title: 'RunByte: Reddit Intent Engine',
    description:
      'Used by 240+ founders (4.8★) to surface high-intent Reddit buyer threads and draft natural brand-voice replies in seconds.',
    tone: 'coral',
    image: '/images/showcase/runbyte-showcase.jpg',
    href: studioMeta.links.runbyte,
    cta: 'Visit RunByte',
    external: true,
  },
  {
    eyebrow: 'YouTube · @BlogYourCode',
    domain: 'video proof',
    title: 'MCP Servers, AI Agents & AWS Vectors',
    description:
      'Public hands-on architecture guides covering remote FastMCP deployment in Docker, S3 Vectors, Step Functions, and local LLMs.',
    tone: 'amber',
    image: '/images/showcase/youtube-thumb.jpg',
    href: studioMeta.links.youtube,
    cta: 'Watch channel',
    external: true,
    isVideo: true,
  },
  {
    eyebrow: 'Writing · Distributed Systems',
    domain: 'medium',
    title: 'Kafka, ClickHouse & ECS Observability',
    description:
      'Production backend breakdowns on idempotent Kafka producers, ClickHouse partitioning, and Prometheus metrics on Amazon ECS.',
    tone: 'teal',
    image: '/images/showcase/diagram-kafka.svg',
    href: studioMeta.links.medium,
    cta: 'Read articles',
    external: true,
  },
];

export const pillars: PillarItem[] = [
  {
    title: 'Built for production',
    body: 'Auth, queues, and cost caps handled from day one.',
    tone: 'indigo',
    icon: 'craft',
  },
  {
    title: 'A process, not chaos',
    body: 'Fixed specs, twice-weekly Looms, and clean PRs.',
    tone: 'sky',
    icon: 'async',
  },
  {
    title: 'Weeks, not quarters',
    body: 'Ship your v1 without a 3-month hiring loop.',
    tone: 'coral',
    icon: 'speed',
  },
  {
    title: 'Direct senior contact',
    body: 'No tickets, no junior handoffs.',
    tone: 'emerald',
    icon: 'direct',
  },
];

export const faqGroups: FaqGroup[] = [
  {
    id: 'process',
    label: 'Process & async',
    items: [
      {
        q: 'What does working async actually look like?',
        a: 'You receive a fixed scope document within 48 hours of our intro call, clean GitHub pull requests straight into your repository, Loom video walkthroughs twice a week, and an optional weekly 30-minute sync during US East morning / EU afternoon.',
      },
      {
        q: 'Who actually writes the code?',
        a: 'Senior systems engineers with 10+ years of backend, cloud, and production AI experience. We never outsource client repos to junior contractors.',
      },
      {
        q: 'How many engagements do you take at once?',
        a: 'We strictly cap active client work at 1–2 focused builds per month so every architecture gets senior-level rigor alongside our own SaaS products.',
      },
    ],
  },
  {
    id: 'pricing',
    label: 'Scope & engagement',
    items: [
      {
        q: 'How do scope and pricing work?',
        a: 'Every project is scoped on our 20-minute intro call and quoted within 48 hours as a fixed-scope sprint or monthly retainer. You lock exact deliverables and timeline upfront with zero hourly padding.',
      },
      {
        q: 'Can we start small before committing to a full build?',
        a: 'Yes. Many founders start with a 1–2 week Prototype-to-Production Rescue or focused MCP sprint to see code quality and delivery speed firsthand before expanding.',
      },
      {
        q: 'What happens after the sprint ships?',
        a: 'We hand over clean documentation, deployment runbooks, and architecture diagrams. If you want ongoing guidance, you can transition to a light async monthly retainer.',
      },
    ],
  },
  {
    id: 'tech',
    label: 'Tech & IP',
    items: [
      {
        q: 'Do we own 100% of the code and infrastructure?',
        a: 'Completely. Everything is committed directly into your GitHub organization and deployed to your own cloud accounts with zero vendor lock-in.',
      },
      {
        q: 'What tech stack do you specialize in?',
        a: 'FastMCP, Python, TypeScript/Node, Java/Spring Boot, Go, PostgreSQL, Kafka, ClickHouse, Docker, AWS (ECS, Step Functions, S3 Vectors, OpenSearch), Qdrant, and OpenAI / Anthropic / Gemini / Ollama.',
      },
      {
        q: 'Can you work with our existing Cursor or Lovable codebase?',
        a: 'Yes. We regularly audit AI-generated repositories, fix auth/RLS/payment edge cases, introduce clean database migrations, and stabilize them for paying users.',
      },
    ],
  },
];
