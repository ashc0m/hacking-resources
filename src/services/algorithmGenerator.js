const DEFAULT_IDEAS = [
  'Graph-based recommender with locality-sensitive hashing',
  'Hybrid genetic search with constraint propagation',
  'Streaming sketch with Count-Min and HyperLogLog fusion',
  'Differentiable dynamic programming with learned heuristics',
  'Multi-armed bandit with contextual embeddings',
];

export function generateAlgorithmIdeas(prompt = '', howMany = 5) {
  const base = (prompt || '').trim().toLowerCase();
  const seeds = [...DEFAULT_IDEAS];
  // Expand and shuffle deterministically from prompt hash
  const hash = [...base].reduce((acc, ch) => (acc * 33 + ch.charCodeAt(0)) >>> 0, 5381);
  const rng = mulberry32(hash || 1);

  // Synthesize ideas by mixing patterns
  const patterns = [
    'with adaptive cooling',
    'using bloom-filter guided pruning',
    'with online convex optimization',
    'leveraging reservoir sampling',
    'with partial-order reduction',
    'using probabilistic circuits',
    'with sketch-refine iteration',
    'with zero-copy memory layout',
  ];

  const topics = [
    'routing', 'scheduling', 'search', 'ranking', 'clustering', 'anomaly detection',
    'deduplication', 'graph mining', 'feature selection', 'segmentation'
  ];

  const ideas = [];
  while (ideas.length < Math.max(1, howMany)) {
    const seed = pick(seeds, rng);
    const pattern = pick(patterns, rng);
    const topic = pick(topics, rng);
    const flavored = base ? `for ${base}` : `for ${topic}`;
    ideas.push(`${seed} ${pattern} ${flavored}`);
  }

  return dedupe(ideas);
}

function pick(list, rng) {
  const idx = Math.floor(rng() * list.length);
  return list[idx];
}

function dedupe(arr) {
  return [...new Set(arr)];
}

function mulberry32(a) {
  return function() {
    let t = (a += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
