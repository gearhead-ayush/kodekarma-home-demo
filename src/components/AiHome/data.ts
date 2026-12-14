/* =================================================================
   AI-era homepage: all copy and content in one place.
   Anything marked PLACEHOLDER / TODO must be replaced with real data.
   Tone: witty and human, but credible. Jokes land on the old way of
   working, never on the reader.
   ================================================================= */

/** TODO: point these at the real AI-track routes once they exist. */
/** Base path for public assets (set when hosted under a sub-path, e.g. GitHub Pages). */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const LINKS = {
  courses: 'https://www.kodekarma.dev/frontend/courses', // TODO: AI course catalogue
  live: 'https://www.kodekarma.dev/frontend/courses', // TODO: live-sessions page / booking flow
  pricing: 'https://www.kodekarma.dev/pricing',
  about: 'https://www.kodekarma.dev/company/about',
  contact: 'https://www.kodekarma.dev/company/contact-us',
  blog: 'https://www.kodekarma.dev/frontend/blogs',
  privacy: 'https://www.kodekarma.dev/terms-and-policies/privacy-policies',
  terms: 'https://www.kodekarma.dev/terms-and-policies/terms-and-conditions',
  refund: 'https://www.kodekarma.dev/terms-and-policies/refund-policies',
};

export const SOCIAL = [
  { label: 'Discord', href: 'https://discord.gg/bnrpxmWSN4', members: '1k+' },
  { label: 'YouTube', href: 'https://www.youtube.com/engineerchirag', members: '30k+' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/engineerchirag/', members: '50k+' },
  { label: 'X', href: 'https://x.com/engineerchirag', members: '2k+' },
];

/* ---------------- Instructor ---------------- */

/** Chirag Goel: details carried over from the previous homepage's mentorship section. */
export const INSTRUCTOR = {
  name: 'Chirag Goel',
  handle: '@engineerchirag',
  role: 'Engineering Manager @ Google',
  avatar: `${BASE}/avatar_chirag.webp`,
  tags: ['Engineering Manager @ Google', 'Staff Engineer', 'System Design expert'],
  stats: [
    { value: '10+', label: 'years in engineering' },
    { value: '100k+', label: 'students mentored' },
    { value: '30k+', label: 'on YouTube' },
    { value: '50k+', label: 'on LinkedIn' },
  ],
  youtube: 'https://www.youtube.com/engineerchirag',
  linkedin: 'https://www.linkedin.com/in/engineerchirag/',
};

/* ---------------- 01 · What changed ---------------- */

export const SHIFT_ROWS = [
  { label: 'how you write code', before: 'Typing every line by hand.', after: 'Orchestrating AI agents.' },
  { label: 'how you scale', before: 'One server and a prayer.', after: 'Load balancers, caches, queues.' },
  { label: 'what you build', before: 'CRUD apps.', after: 'RAG pipelines and AI agents.' },
  { label: 'what makes you senior', before: 'Knowing an API by heart.', after: 'Designing for 10M users, with AI inside.' },
];

/* ---------------- 03 · Skill map ---------------- */

export type SkillId =
  // system design stack
  | 'sdbasics'
  | 'caching'
  | 'data'
  | 'queues'
  | 'apis'
  // AI stack
  | 'fundamentals'
  | 'prompting'
  | 'coding'
  | 'rag'
  | 'agents'
  // where they meet
  | 'sysdesign'
  | 'evals'
  | 'ship';

export interface Skill {
  id: SkillId;
  label: string;
  /** Position in a 1000 × 640 layout space. */
  x: number;
  y: number;
  /** Which stack the skill belongs to. */
  stack: 'system design' | 'ai engineering' | 'where they meet';
  layer: string;
  why: string;
  topics: string[];
}

export const SKILLS: Skill[] = [
  // ── System design stack (left) ──
  {
    id: 'sdbasics',
    label: 'System design fundamentals',
    x: 250,
    y: 575,
    stack: 'system design',
    layer: 'foundation',
    why: 'Every large system is built from the same few ideas: spread the load, keep copies, fail gracefully. Learn them once, use them for your whole career.',
    topics: [
      'horizontal vs vertical scaling',
      'load balancing',
      'latency vs throughput',
      'CAP & consistency',
      'back-of-envelope estimates',
    ],
  },
  {
    id: 'caching',
    label: 'Caching & CDNs',
    x: 100,
    y: 445,
    stack: 'system design',
    layer: 'core',
    why: 'The fastest request is the one you never make. Caching is how systems stay fast and cheap, and invalidation is how they stay correct.',
    topics: [
      'cache-aside & write-through',
      'eviction (LRU / LFU)',
      'Redis',
      'CDNs & edge',
      'cache invalidation (the hard part)',
    ],
  },
  {
    id: 'data',
    label: 'Databases & sharding',
    x: 390,
    y: 445,
    stack: 'system design',
    layer: 'core',
    why: 'Data outlives code. How you store, index, replicate and split it decides how far your system can grow before it falls over.',
    topics: [
      'SQL vs NoSQL',
      'indexing',
      'replication',
      'sharding & partitioning',
      'consistency trade-offs',
    ],
  },
  {
    id: 'queues',
    label: 'Queues & async',
    x: 100,
    y: 300,
    stack: 'system design',
    layer: 'systems',
    why: 'When traffic spikes, queues are the shock absorbers. They decouple services and let slow work, like LLM calls, happen safely in the background.',
    topics: [
      'Kafka & message queues',
      'pub-sub & fan-out',
      'retries & idempotency',
      'back-pressure',
      'event-driven design',
    ],
  },
  {
    id: 'apis',
    label: 'APIs & rate limiting',
    x: 390,
    y: 300,
    stack: 'system design',
    layer: 'systems',
    why: 'Every service, and every AI agent tool, is an API. Design them well, protect them with limits, and your system survives its own success.',
    topics: [
      'REST vs gRPC vs WebSockets',
      'rate limiting & quotas',
      'pagination',
      'idempotency keys',
      'auth at the edge',
    ],
  },

  // ── AI stack (right) ──
  {
    id: 'fundamentals',
    label: 'LLM fundamentals',
    x: 750,
    y: 575,
    stack: 'ai engineering',
    layer: 'foundation',
    why: 'Everything AI sits on this. If you can’t reason about tokens and context, you can’t debug, budget or design anything built on a model. You’ll just be vibing.',
    topics: [
      'tokens & tokenizers',
      'context windows',
      'embeddings',
      'sampling & temperature',
      'model trade-offs',
    ],
  },
  {
    id: 'prompting',
    label: 'Prompt & context',
    x: 610,
    y: 445,
    stack: 'ai engineering',
    layer: 'core',
    why: 'The model only knows what you put in front of it. Deciding what goes in the context window, and in what shape, is most of the job.',
    topics: [
      'system prompts',
      'structured output',
      'few-shot design',
      'context budgeting',
      'prompt injection',
    ],
  },
  {
    id: 'coding',
    label: 'AI-assisted coding',
    x: 885,
    y: 445,
    stack: 'ai engineering',
    layer: 'core',
    why: 'Your day job changes first. Delegate to coding agents, review their diffs like you mean it, and ship faster without shipping worse.',
    topics: [
      'agentic IDE workflows',
      'spec → plan → diff',
      'reviewing AI code',
      'test-first prompting',
      'when not to use AI',
    ],
  },
  {
    id: 'rag',
    label: 'RAG & vector DBs',
    x: 610,
    y: 300,
    stack: 'ai engineering',
    layer: 'systems',
    why: 'Models don’t know your data. Retrieval grounds them in it. And a vector database is still a database, so everything from the left stack applies.',
    topics: [
      'chunking strategies',
      'vector indexes',
      'hybrid search',
      'reranking',
      'citations & grounding',
    ],
  },
  {
    id: 'agents',
    label: 'Agents & tool use',
    x: 885,
    y: 300,
    stack: 'ai engineering',
    layer: 'systems',
    why: 'Agents turn a model into software that acts. Every tool an agent calls is an API, so the same rules about limits, retries and failure apply.',
    topics: [
      'function calling',
      'MCP servers',
      'planning loops',
      'multi-agent systems',
      'sandboxing & permissions',
    ],
  },

  // ── Where they meet (top) ──
  {
    id: 'sysdesign',
    label: 'AI system design',
    x: 320,
    y: 150,
    stack: 'where they meet',
    layer: 'architecture',
    why: 'Where the two stacks meet. Designing ChatGPT, Copilot or AI search means load balancers and caches and also tokens, GPUs and guardrails, at 10M users.',
    topics: [
      'streaming at scale',
      'semantic caching',
      'rate limiting LLM APIs',
      'GPU serving & batching',
      'cost per request',
    ],
  },
  {
    id: 'evals',
    label: 'Evals & LLMOps',
    x: 690,
    y: 150,
    stack: 'where they meet',
    layer: 'architecture',
    why: 'Non-deterministic systems need a new kind of testing and monitoring. Evals are the unit tests of AI engineering, and most teams still skip them.',
    topics: [
      'golden datasets',
      'LLM-as-judge',
      'tracing & spans',
      'regression gates in CI',
      'drift & cost monitoring',
    ],
  },
  {
    id: 'ship',
    label: 'Shipping AI at scale',
    x: 500,
    y: 45,
    stack: 'where they meet',
    layer: 'outcome',
    why: 'The point of all of it: an AI product that real people use, at real scale, without falling over or bankrupting you.',
    topics: [
      'scoping AI features',
      'UX for streaming & errors',
      'human-in-the-loop',
      'capacity planning',
      'launch checklists',
    ],
  },
];

export const SKILL_EDGES: Array<[SkillId, SkillId]> = [
  // system design stack
  ['sdbasics', 'caching'],
  ['sdbasics', 'data'],
  ['caching', 'queues'],
  ['data', 'apis'],
  ['queues', 'sysdesign'],
  ['apis', 'sysdesign'],
  // AI stack
  ['fundamentals', 'prompting'],
  ['fundamentals', 'coding'],
  ['prompting', 'rag'],
  ['coding', 'agents'],
  ['rag', 'sysdesign'],
  ['rag', 'evals'],
  ['agents', 'evals'],
  ['agents', 'sysdesign'],
  // bridges between the stacks
  ['data', 'rag'],
  ['apis', 'agents'],
  // outcome
  ['sysdesign', 'ship'],
  ['evals', 'ship'],
];

/* ---------------- 05 · Journey: the courses ---------------- */

export interface Course {
  id: 'frontend-sd' | 'backend-sd' | 'ai-engineering' | 'ai-sd';
  title: string;
  /** What you'll be able to do, in one short line. */
  outcome: string;
  topics: string[];
  /** Skill-map nodes this course covers (drives "covered in →" on the skill map). */
  skills: SkillId[];
  href: string;
}

/** The KodeKarma course line-up: system design + AI only. TODO: link each to its real course page. */
export const COURSES: Course[] = [
  {
    id: 'frontend-sd',
    title: 'Frontend System Design',
    outcome: 'Design fast, scalable UIs.',
    topics: ['rendering patterns', 'state & caching', 'performance'],
    skills: ['sdbasics', 'caching', 'apis'],
    href: LINKS.courses,
  },
  {
    id: 'backend-sd',
    title: 'Backend System Design',
    outcome: 'Design systems for millions of users.',
    topics: ['load balancing', 'databases & sharding', 'queues'],
    skills: ['sdbasics', 'caching', 'data', 'queues', 'apis'],
    href: LINKS.courses,
  },
  {
    id: 'ai-engineering',
    title: 'AI Engineering',
    outcome: 'Build with LLMs, RAG and agents.',
    topics: ['LLMs & prompting', 'RAG', 'agents & evals'],
    skills: ['fundamentals', 'prompting', 'coding', 'rag', 'agents', 'evals'],
    href: LINKS.courses,
  },
  {
    id: 'ai-sd',
    title: 'AI System Design',
    outcome: 'Design AI products at scale.',
    topics: ['LLM serving', 'semantic caching', 'cost & guardrails'],
    skills: ['sysdesign', 'evals', 'ship'],
    href: LINKS.courses,
  },
];

/* ---------------- 06 · Proof ---------------- */

/** Real figures carried over from the previous homepage. */
export const STATS = [
  { value: '100k+', label: 'students mentored' },
  { value: '10k+', label: 'developers learning on KodeKarma' },
  { value: '50+', label: 'companies our learners work at' },
  { value: '10+', label: 'years of teaching experience' },
];

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  /**
   * These learners are real people. The AI-focused quotes below are DRAFTS
   * written for the new offering, not things they have said. Send each person
   * their draft, apply their edits, and set approved: true once they agree.
   * Unapproved quotes render with a visible "draft" tag.
   */
  approved: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Tarun Chaudhary',
    role: 'Staff Software Engineer',
    company: 'Google',
    avatar: `${BASE}/avatar_tarun.png`,
    quote:
      'The AI System Design track treats LLM apps like the distributed systems they are: caching, cost per request, guardrails. Exactly the conversations I’m having at work now.',
    approved: false,
  },
  {
    name: 'Ashish Pai',
    role: 'Staff Software Engineer',
    company: 'ServiceNow',
    avatar: `${BASE}/avatar_ashish.png`,
    quote:
      'Chirag’s live session on agents cut straight through the hype. I left with a mental model for tool design and evals that I used in a production rollout the very next week.',
    approved: false,
  },
  {
    name: 'Dimple Kumari',
    role: 'Frontend Developer',
    company: 'IBM',
    avatar: `${BASE}/avatar_dimple.png`,
    quote:
      'I was worried AI would make frontend skills obsolete. LLM Engineering showed me how to build streaming AI interfaces instead. My React experience turned into an advantage.',
    approved: false,
  },
  {
    name: 'Prince Tripathi',
    role: 'Frontend Developer',
    company: 'Walmart',
    avatar: `${BASE}/avatar_prince.png`,
    quote:
      'The live RAG build was brilliant. Watching someone debug bad retrieval in real time taught me more than a month of blog posts ever did.',
    approved: false,
  },
  {
    name: 'Yana Harris',
    role: 'Principal UI Engineer',
    company: 'Amazon',
    avatar: `${BASE}/avatar_rahul.png`, // TODO: confirm this is the right photo
    quote:
      'AI-Assisted Coding changed how my team works. We write specs and review agent diffs instead of typing boilerplate, and our review quality actually went up.',
    approved: false,
  },
  {
    name: 'Ankit Sharma',
    role: 'Frontend Engineer',
    company: 'Flipkart',
    avatar: `${BASE}/avatar_ankit.png`,
    quote:
      'Build AI Agents is the most practical course I’ve taken. My final project, an internal agent with MCP tools and a trace viewer, is now used by my team.',
    approved: false,
  },
  {
    name: 'Priya Singh',
    role: 'Senior Frontend Developer',
    company: 'Microsoft',
    avatar: `${BASE}/avatar_priya.png`,
    quote:
      'Evals were my blind spot. After the LLMOps module I stopped shipping prompts on vibes. Every prompt change now has to pass a golden set in CI.',
    approved: false,
  },
];

/* ---------------- 06 · FAQ ---------------- */

export const FAQS = [
  {
    q: 'Do I need an ML or maths background?',
    a: 'No. If you can build a web app, you can learn this. We teach the intuition with code, not equations.',
  },
  {
    q: 'Why system design and AI together?',
    a: 'Every real AI product is a distributed system with a model inside. You need both to build one.',
  },
  {
    q: 'Who is this for?',
    a: 'Engineers with 0–8 years of experience, students, and anyone moving into senior or AI engineering roles.',
  },
  {
    q: 'How does pricing work?',
    a: 'Courses and live sessions are paid. [PLACEHOLDER: pricing model and any free previews.] Details on the pricing page.',
  },
  {
    q: 'What happens in a live session?',
    a: 'A practitioner designs or builds something live, you follow along, then open Q&A. [PLACEHOLDER: recordings policy.]',
  },
];
