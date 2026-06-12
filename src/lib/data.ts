import type { Project, Skill, Experience, Testimonial, BlogPost } from '@/types';

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'Helix Analytics Platform',
    category: 'SaaS · Data',
    description: 'Real-time analytics dashboard processing 4B+ events/day with sub-second query latency.',
    tags: ['Next.js', 'ClickHouse', 'Kafka', 'TypeScript'],
    year: '2024',
    gradient: 'from-sky-500 via-blue-600 to-indigo-700',
  },
  {
    id: 'p2',
    title: 'Nimbus Banking App',
    category: 'Fintech · Mobile',
    description: 'End-to-end neobank experience with biometric auth, instant transfers and AI insights.',
    tags: ['React Native', 'Node.js', 'Postgres', 'AWS'],
    year: '2024',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
  },
  {
    id: 'p3',
    title: 'Atlas Design System',
    category: 'Open Source',
    description: '120+ accessible components used by 9 product teams. 18k weekly npm downloads.',
    tags: ['React', 'Radix', 'Storybook', 'Tailwind'],
    year: '2023',
    gradient: 'from-fuchsia-500 via-purple-600 to-indigo-700',
  },
  {
    id: 'p4',
    title: 'Vector AI Studio',
    category: 'AI · Productivity',
    description: 'No-code workflow builder for LLM pipelines with built-in observability and evals.',
    tags: ['LangChain', 'Pinecone', 'tRPC', 'Prisma'],
    year: '2024',
    gradient: 'from-amber-500 via-orange-600 to-rose-700',
  },
  {
    id: 'p5',
    title: 'Orbit Commerce Engine',
    category: 'E‑commerce',
    description: 'Headless commerce backbone powering 240 storefronts and $180M+ in annual GMV.',
    tags: ['GraphQL', 'Stripe', 'Redis', 'Kubernetes'],
    year: '2022',
    gradient: 'from-rose-500 via-pink-600 to-fuchsia-700',
  },
  {
    id: 'p6',
    title: 'Lumen IoT Mesh',
    category: 'Hardware · IoT',
    description: 'Low-power mesh network for smart buildings — 50k+ deployed nodes across 12 cities.',
    tags: ['Rust', 'MQTT', 'Edge', 'C++'],
    year: '2023',
    gradient: 'from-lime-500 via-emerald-600 to-teal-700',
  },
];

export const skills: Skill[] = [
  { name: 'TypeScript', level: 96, category: 'Languages' },
  { name: 'React / Next.js', level: 95, category: 'Frontend' },
  { name: 'Node.js', level: 92, category: 'Backend' },
  { name: 'PostgreSQL', level: 88, category: 'Data' },
  { name: 'System Design', level: 90, category: 'Architecture' },
  { name: 'AWS / GCP', level: 85, category: 'Cloud' },
  { name: 'Rust', level: 72, category: 'Languages' },
  { name: 'Figma', level: 80, category: 'Design' },
];

export const experiences: Experience[] = [
  {
    company: 'Stripe',
    role: 'Senior Product Engineer',
    period: '2022 — Present',
    location: 'Remote · EU',
    bullets: [
      'Led the redesign of the merchant onboarding flow, lifting activation by 31% across 14 markets.',
      'Owned a platform team of 6 engineers shipping the next-gen checkout SDK.',
      'Drove a migration to a typed RPC layer, cutting average bug resolution time by 42%.',
    ],
  },
  {
    company: 'Linear',
    role: 'Product Engineer',
    period: '2020 — 2022',
    location: 'Remote',
    bullets: [
      'Designed and shipped the Cycles feature used by 80% of active workspaces in week one.',
      'Built the realtime sync engine handling 200k concurrent collaborative sessions.',
    ],
  },
  {
    company: 'Vercel',
    role: 'Frontend Engineer',
    period: '2018 — 2020',
    location: 'Berlin, DE',
    bullets: [
      'Contributed to Next.js core — image optimization and incremental static regeneration.',
      'Authored the dashboard performance audit that reduced TTI from 4.2s to 1.1s.',
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Priya Raman',
    role: 'VP of Engineering',
    company: 'Stripe',
    quote: 'Alexander combines a rare blend of taste, technical depth and ownership. Every project he touches ships faster and feels better.',
    rating: 5,
  },
  {
    name: 'Marcus Hoffmann',
    role: 'CTO',
    company: 'Nimbus',
    quote: 'He rebuilt our payments stack in three months. Six months later it was processing 10x the volume with half the on-call pages.',
    rating: 5,
  },
  {
    name: 'Sofia Lindgren',
    role: 'Head of Design',
    company: 'Linear',
    quote: 'The most thoughtful engineer I have worked with. He sweats the details that turn good products into great ones.',
    rating: 5,
  },
];

export const posts: BlogPost[] = [
  {
    id: 'b1',
    title: 'Designing systems that survive their second year',
    excerpt: 'A practical guide to extracting design tokens, governance and theming patterns that scale across teams.',
    date: 'Mar 12, 2024',
    readTime: '11 min',
    tag: 'Engineering',
  },
  {
    id: 'b2',
    title: 'Notes on building latency-sensitive UIs',
    excerpt: 'How we shaved 280ms off our heaviest screen by rethinking the rendering and data dependency graph.',
    date: 'Jan 4, 2024',
    readTime: '7 min',
    tag: 'Performance',
  },
  {
    id: 'b3',
    title: 'The hidden cost of micro-frontends',
    excerpt: 'Three years after adopting MFEs, here is what worked, what did not, and what I would do differently.',
    date: 'Oct 21, 2023',
    readTime: '14 min',
    tag: 'Architecture',
  },
];

export const stats = [
  { value: '8+', label: 'Years experience' },
  { value: '60+', label: 'Projects shipped' },
  { value: '$180M', label: 'GMV powered' },
  { value: '4.9★', label: 'Client rating' },
];

export const clients = [
  'Stripe', 'Linear', 'Vercel', 'Nimbus', 'Helix', 'Orbit', 'Lumen', 'Atlas', 'Vector', 'Northwind',
];
