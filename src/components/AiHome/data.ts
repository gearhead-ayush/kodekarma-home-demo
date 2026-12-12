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
  live: '#live', // TODO: live-sessions page / booking flow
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

/* ---------------- 01 · What changed ---------------- */

export const SHIFT_ROWS = [
  {
    label: 'how you write code',
    before: 'Typing every line by hand. Stack Overflow open in tab #47.',
    after:
      'Orchestrating agents that write, test and refactor, then reviewing them like a slightly suspicious tech lead.',
  },
  {
    label: 'how you think about scale',
    before: 'One server, one database, and a prayer.',
    after: 'Load balancers, caches, queues and GPUs, each one placed on purpose.',
  },
  {
    label: 'what you build',
    before: 'CRUD app #3. With a dark-mode toggle this time.',
    after:
      'RAG pipelines and agents on a backbone that survives real traffic. Software that reasons. (Mostly.)',
  },
  {
    label: 'what makes you senior',
    before: 'Knowing a framework’s API by heart.',
    after:
      'Designing systems for 10M users, and knowing when the model inside them is confidently wrong.',
  },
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

/* ---------------- 04 · Tracks ---------------- */

export interface Track {
  id: string;
  title: string;
  promise: string;
  level: 1 | 2 | 3;
  levelLabel: string;
  /** TODO: confirm real durations / module counts. */
  duration: string;
  modules: number;
  build: string;
  skills: SkillId[];
  href: string;
}

export const TRACKS: Track[] = [
  {
    id: 'system-design-foundations',
    title: 'System Design Foundations',
    promise: 'Start here. The ideas every large system is built on.',
    level: 1,
    levelLabel: 'Beginner → Intermediate',
    duration: '6 weeks',
    modules: 20,
    build:
      'Design docs for a URL shortener, a chat app and a news feed, reviewed live by practitioners.',
    skills: ['sdbasics', 'caching', 'data', 'queues', 'apis'],
    href: LINKS.courses,
  },
  {
    id: 'ai-assisted-coding',
    title: 'AI-Assisted Coding',
    promise: 'Change how you work this week, not “someday”.',
    level: 1,
    levelLabel: 'All levels',
    duration: '2 weeks',
    modules: 8,
    build:
      'A full feature shipped end-to-end with a coding agent: spec, plan, diff, tests, review.',
    skills: ['coding', 'fundamentals'],
    href: LINKS.courses,
  },
  {
    id: 'llm-engineering',
    title: 'LLM Engineering',
    promise: 'Go from “I called the API” to “I engineered around it”.',
    level: 2,
    levelLabel: 'Beginner → Intermediate',
    duration: '5 weeks',
    modules: 18,
    build:
      'A streaming chat app with retrieval over your own docs, structured outputs and a cost dashboard.',
    skills: ['fundamentals', 'prompting', 'rag'],
    href: LINKS.courses,
  },
  {
    id: 'ai-agents',
    title: 'Build AI Agents',
    promise: 'Software that plans, calls tools, and owns up when it’s wrong.',
    level: 2,
    levelLabel: 'Intermediate',
    duration: '5 weeks',
    modules: 16,
    build:
      'A research agent with MCP tools, memory, guardrails and a trace viewer to debug every step.',
    skills: ['agents', 'evals', 'apis'],
    href: LINKS.courses,
  },
  {
    id: 'ai-system-design',
    title: 'AI System Design',
    promise:
      'The capstone, where both halves meet: design ChatGPT, Copilot and AI search at scale.',
    level: 3,
    levelLabel: 'Advanced',
    duration: '6 weeks',
    modules: 20,
    build:
      'Production-grade design docs for an AI assistant, a coding copilot and an AI search engine.',
    skills: ['sysdesign', 'evals', 'ship', 'caching', 'queues'],
    href: LINKS.courses,
  },
];

/* ---------------- What you'll design ---------------- */

export interface DesignProblem {
  title: string;
  pitch: string;
  concepts: string[];
  level: 1 | 2 | 3;
}

/** Classic system design problems covered in the tracks. ("-style" = inspired by, not affiliated.) */
export const CLASSIC_PROBLEMS: DesignProblem[] = [
  { title: 'URL shortener', pitch: 'Billions of links, millisecond redirects.', concepts: ['base62 IDs', 'key-value store', 'caching'], level: 1 },
  { title: 'Distributed rate limiter', pitch: 'Protect every API, fairly, across many servers.', concepts: ['token bucket', 'Redis', 'sliding window'], level: 1 },
  { title: 'WhatsApp-style chat', pitch: 'Real-time delivery, online presence, two billion people.', concepts: ['WebSockets', 'fan-out', 'presence'], level: 2 },
  { title: 'Instagram-style feed', pitch: 'A personalised feed that loads instantly.', concepts: ['fan-out on write', 'ranking', 'CDN'], level: 2 },
  { title: 'Uber-style dispatch', pitch: 'Match riders and drivers in real time.', concepts: ['geo-indexing', 'event streams', 'consistency'], level: 3 },
  { title: 'YouTube-style streaming', pitch: 'Video for millions, without the buffering wheel.', concepts: ['transcoding', 'CDN', 'adaptive bitrate'], level: 3 },
];

/** AI-era system design problems: the same fundamentals, plus a model in the loop. */
export const AI_PROBLEMS: DesignProblem[] = [
  { title: 'ChatGPT-style assistant', pitch: 'Streaming answers for 10M daily users.', concepts: ['token streaming', 'KV cache', 'GPU batching'], level: 3 },
  { title: 'AI code copilot', pitch: 'Suggestions in under 300 ms, on every keystroke.', concepts: ['latency budgets', 'context retrieval', 'speculative decoding'], level: 3 },
  { title: 'AI search engine', pitch: 'Answers with citations from the live web.', concepts: ['hybrid search', 'reranking', 'semantic cache'], level: 3 },
  { title: 'RAG over 10M documents', pitch: 'Grounded answers from your company’s own data.', concepts: ['chunking', 'vector DB', 'evals'], level: 2 },
];

/* ---------------- 05 · Live sessions ---------------- */

/**
 * PLACEHOLDER: sample topics only. Replace titles, hosts, dates and links
 * with the real schedule (ideally fetched from the DB).
 */
export const LIVE_SESSIONS = [
  {
    title: 'Build a RAG app from zero to deployed, live',
    format: 'Live build',
    duration: '90 min',
    host: '[Host name]',
    when: '[Date] · [Time IST]',
  },
  {
    title: 'Design WhatsApp-scale chat, live: queues, presence and fan-out',
    format: 'System design',
    duration: '90 min',
    host: '[Host name]',
    when: '[Date] · [Time IST]',
  },
  {
    title: 'Agents that don’t loop forever: tool design in practice',
    format: 'Workshop',
    duration: '2 hrs',
    host: '[Host name]',
    when: '[Date] · [Time IST]',
  },
  {
    title: 'Designing ChatGPT-scale systems: latency, cost, caching',
    format: 'Deep dive',
    duration: '90 min',
    host: '[Host name]',
    when: '[Date] · [Time IST]',
  },
];

export const LIVE_PERKS = [
  {
    title: 'Build along, live',
    text: 'Code with the host in real time. No pre-recorded “and then magic happens” edits.',
  },
  {
    title: 'Real-time Q&A',
    text: 'Open Q&A with practitioners. “Why is my agent looping?” is a perfectly valid question.',
  },
  {
    title: 'Keep the receipts',
    text: 'Code, notes and resources from every session. [PLACEHOLDER: confirm recordings policy]',
  },
];

/* ---------------- 05 · Proof ---------------- */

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

/* ---------------- 05 · Manifesto ---------------- */

export const MANIFESTO = [
  'The job didn’t disappear. It moved up a layer.',
  'The engineers who thrive next won’t be the ones who type the fastest. The model types faster anyway.',
  'They’ll be the ones who can design systems that survive real traffic, know what to hand to a model, and prove it works.',
  'That’s a skill. Skills can be learned.',
];

/* ---------------- 06 · FAQ ---------------- */

export const FAQS = [
  {
    q: 'Do I need a machine learning or maths background?',
    a: 'No. AI engineering is mostly software engineering: APIs, data, systems, testing. You won’t be training models from scratch or deriving backprop on a whiteboard. When a concept needs maths (embeddings, similarity, sampling), we teach the intuition with code. If you can centre a div, you can build a RAG pipeline. Arguably the div is harder.',
  },
  {
    q: 'How does pricing work?',
    a: 'Courses and live sessions are paid, because good teaching (and GPUs) cost money. [PLACEHOLDER: describe the model: per course, bundle or membership, plus any free preview lessons.] Full details are on the pricing page.',
  },
  {
    q: 'What happens in a live session?',
    a: 'A practitioner builds or designs something real on screen while you follow along, then stays for open Q&A. Small enough to ask questions, structured enough to actually learn something. [PLACEHOLDER: confirm format, batch size and recordings policy.]',
  },
  {
    q: 'Why system design and AI together?',
    a: 'Because that’s what the job now is. Every serious AI product is a distributed system: load balancers, caches, queues and databases, with a model in the middle. Engineers who only know prompts can’t make it scale, and engineers who only know system design can’t make it smart. We teach both, then put them together in AI system design.',
  },
  {
    q: 'Who is this for?',
    a: 'Software engineers with 0–8 years of experience who can feel the job changing and want a clear plan; students and fresh grads who want to start their career on the right side of the shift; engineers levelling up to senior, where system design is the bar; and engineers moving into AI engineering: LLM apps, agents and AI infrastructure.',
  },
  {
    q: 'How is this different from YouTube tutorials?',
    a: 'Tutorials show you someone else building, at 2× speed, while you nod along. Here you build it yourself, in order, with every track ending in a real project, and live sessions where you can ask an actual practitioner why your agent is stuck in a loop. Less nodding, more shipping.',
  },
  {
    q: 'I already know JavaScript and React. Is that wasted?',
    a: 'Not even slightly. It’s your unfair advantage. Most AI products are web products: streaming UIs, tool servers, APIs. The tracks build on what you already know and add the AI layer on top.',
  },
  {
    q: 'Won’t all of this be outdated in six months?',
    a: 'The tools will change (probably next Tuesday). The fundamentals won’t: context, retrieval, agents, evals, system design. We teach the principles that survive model upgrades, and keep the tooling current as it moves.',
  },
];
