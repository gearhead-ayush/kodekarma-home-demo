/** Word clusters for the embedding galaxy (kept separate so the legend can load without the canvas code). */
export interface Cluster {
  name: string;
  color: [number, number, number];
  center: [number, number, number];
  words: string[];
}

export const CLUSTERS: Cluster[] = [
  {
    name: 'ai engineering',
    color: [34, 211, 238],
    center: [0.15, -0.85, 0.1],
    words: [
      'LLM',
      'RAG',
      'agents',
      'embeddings',
      'evals',
      'MCP',
      'fine-tuning',
      'prompts',
      'tokens',
    ],
  },
  {
    name: 'frontend',
    color: [139, 124, 255],
    center: [-0.2, -0.25, -0.1],
    words: ['React', 'Vue', 'CSS', 'TypeScript', 'Next.js', 'Svelte', 'Tailwind'],
  },
  {
    name: 'data',
    color: [96, 165, 250],
    center: [0.2, 0.3, 0.1],
    words: ['SQL', 'Postgres', 'vectors', 'Redis', 'pgvector'],
  },
  {
    name: 'dev life',
    color: [255, 107, 139],
    center: [-0.1, 0.85, -0.1],
    words: ['coffee', 'standup', 'deadline', 'bugs', 'works on my machine', 'Stack Overflow'],
  },
];

export const GALAXY_LEGEND = CLUSTERS.map((c) => ({
  name: c.name,
  color: `rgb(${c.color.join(',')})`,
}));
