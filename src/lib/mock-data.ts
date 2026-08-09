import {
  Brain,
  Network,
  Sparkles,
  ShieldCheck,
  GitBranch,
  Cpu,
  Layers,
  Gauge,
  type LucideIcon,
} from 'lucide-react';

export type Feature = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  accent: 'violet' | 'coral' | 'orange' | 'pink';
};

export const features: Feature[] = [
  {
    id: 'adaptive',
    icon: Brain,
    title: 'Adaptive Questioning',
    description:
      'Every answer reshapes the next question. InterVue AI tunes difficulty in real time so the interview stays at the edge of your ability.',
    accent: 'violet',
  },
  {
    id: 'rubric',
    icon: ShieldCheck,
    title: 'Rubric-Grounded Scoring',
    description:
      'No black boxes. Each response is evaluated against a transparent rubric covering depth, clarity, trade-offs, and engineering instinct.',
    accent: 'coral',
  },
  {
    id: 'modules',
    icon: Layers,
    title: 'Modular Tracks',
    description:
      'Move through focused tracks — from transformer internals to retrieval systems — each a self-contained assessment with its own signal.',
    accent: 'orange',
  },
  {
    id: 'feedback',
    icon: Sparkles,
    title: 'Editorial Feedback Reports',
    description:
      'Walk away with a premium report: circular scores, strength cards, and a curated curriculum path tuned to your gaps.',
    accent: 'pink',
  },
];

export type Step = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export const howItWorks: Step[] = [
  {
    id: 'configure',
    index: '01',
    title: 'Choose your track',
    description:
      'Pick a focus area or let InterVue AI recommend one. Tracks are modular — combine them to build a full picture of your craft.',
  },
  {
    id: 'interview',
    index: '02',
    title: 'Enter the interview room',
    description:
      'A focused, single-pane conversation. No chat bubbles, no clutter — just the question, your answer, and a quiet sense of momentum.',
  },
  {
    id: 'adapt',
    index: '03',
    title: 'Difficulty adapts to you',
    description:
      'Answer well and the next question deepens. Struggle and it gently recalibrates. You are always being met where you are.',
  },
  {
    id: 'report',
    index: '04',
    title: 'Receive your report',
    description:
      'A premium, editorial report lands in minutes — scores, strengths, gaps, and a curriculum path designed for your next step.',
  },
];

export type Module = {
  id: string;
  title: string;
  level: 'Foundations' | 'Intermediate' | 'Advanced';
  duration: string;
  topics: string[];
  icon: LucideIcon;
  accent: 'violet' | 'coral' | 'orange' | 'pink';
};

export const curriculum: Module[] = [
  {
    id: 'transformers',
    title: 'Transformer Internals',
    level: 'Intermediate',
    duration: '45 min',
    topics: ['Attention', 'Positional Encoding', 'KV Cache', 'Mixture of Experts'],
    icon: Brain,
    accent: 'violet',
  },
  {
    id: 'retrieval',
    title: 'Retrieval & RAG',
    level: 'Foundations',
    duration: '35 min',
    topics: ['Embeddings', 'Vector Search', 'Reranking', 'Hybrid Retrieval'],
    icon: Network,
    accent: 'coral',
  },
  {
    id: 'fine-tuning',
    title: 'Fine-Tuning & LoRA',
    level: 'Advanced',
    duration: '50 min',
    topics: ['PEFT', 'LoRA', 'QLoRA', 'Catastrophic Forgetting'],
    icon: GitBranch,
    accent: 'orange',
  },
  {
    id: 'inference',
    title: 'Inference & Serving',
    level: 'Intermediate',
    duration: '40 min',
    topics: ['Quantization', 'Batching', 'vLLM', 'Speculative Decoding'],
    icon: Cpu,
    accent: 'pink',
  },
  {
    id: 'evaluation',
    title: 'Evaluation & Guardrails',
    level: 'Foundations',
    duration: '30 min',
    topics: ['Benchmarks', 'LLM-as-Judge', 'Hallucinations', 'Safety'],
    icon: Gauge,
    accent: 'violet',
  },
  {
    id: 'agents',
    title: 'Agents & Tooling',
    level: 'Advanced',
    duration: '55 min',
    topics: ['Tool Calling', 'Planning', 'Memory', 'Multi-Agent'],
    icon: Sparkles,
    accent: 'coral',
  },
];

export type InterviewModule = {
  id: string;
  label: string;
  status: 'done' | 'current' | 'upcoming';
  questionCount: number;
};

export const interviewModules: InterviewModule[] = [
  { id: 'm1', label: 'Foundations', status: 'done', questionCount: 4 },
  { id: 'm2', label: 'Transformer Internals', status: 'current', questionCount: 5 },
  { id: 'm3', label: 'Retrieval & RAG', status: 'upcoming', questionCount: 4 },
  { id: 'm4', label: 'Fine-Tuning & LoRA', status: 'upcoming', questionCount: 5 },
];

export type TimelineNode = {
  id: string;
  label: string;
  state: 'complete' | 'active' | 'pending';
};

export const journeyTimeline: TimelineNode[] = [
  { id: 't1', label: 'Warm-up', state: 'complete' },
  { id: 't2', label: 'Foundations', state: 'complete' },
  { id: 't3', label: 'Transformer Internals', state: 'active' },
  { id: 't4', label: 'Retrieval & RAG', state: 'pending' },
  { id: 't5', label: 'Fine-Tuning', state: 'pending' },
  { id: 't6', label: 'Wrap-up', state: 'pending' },
];

export type InterviewQuestion = {
  id: string;
  prompt: string;
  context: string;
  rubric: string[];
};

export const currentQuestion: InterviewQuestion = {
  id: 'q3',
  prompt:
    'Explain how key-value caching reduces redundant computation during autoregressive generation. Where does the memory cost come from, and how does it scale with context length?',
  context:
    'You are 3 questions into the Transformer Internals module. The interviewer is probing your understanding of the inference path, not training.',
  rubric: [
    'Identifies the recomputation avoided across decoding steps',
    'Quantifies memory scaling with sequence length and layers',
    'Mentions at least one mitigation (sliding window, eviction, quantized cache)',
  ],
};

export type ScoreBand = {
  label: string;
  range: [number, number];
  color: string;
};

export const scoreBands: ScoreBand[] = [
  { label: 'Emerging', range: [0, 40], color: '#FF6B6B' },
  { label: 'Developing', range: [40, 65], color: '#FF9F43' },
  { label: 'Proficient', range: [65, 85], color: '#6D4AFF' },
  { label: 'Expert', range: [85, 100], color: '#FF5DA2' },
];

export type DimensionScore = {
  subject: string;
  score: number;
  band: string;
};

export const dimensionScores: DimensionScore[] = [
  { subject: 'Transformer Internals', score: 88, band: 'Expert' },
  { subject: 'Retrieval & RAG', score: 72, band: 'Proficient' },
  { subject: 'Fine-Tuning', score: 64, band: 'Developing' },
  { subject: 'Inference & Serving', score: 81, band: 'Proficient' },
  { subject: 'Evaluation', score: 90, band: 'Expert' },
  { subject: 'Agents & Tooling', score: 58, band: 'Developing' },
];

export type StrengthCard = {
  id: string;
  title: string;
  detail: string;
  score: number;
  accent: 'violet' | 'coral' | 'orange' | 'pink';
};

export const strengths: StrengthCard[] = [
  {
    id: 's1',
    title: 'Mechanical Intuition',
    detail: 'You reason fluently about attention, caching, and the inference hot path — a rare strength at this level.',
    score: 92,
    accent: 'violet',
  },
  {
    id: 's2',
    title: 'Evaluation Literacy',
    detail: 'Strong command of benchmarks, LLM-as-judge, and the pitfalls of metric gaming.',
    score: 90,
    accent: 'pink',
  },
  {
    id: 's3',
    title: 'Serving Trade-offs',
    detail: 'You navigate quantization and batching trade-offs with the pragmatism of someone who has shipped.',
    score: 81,
    accent: 'orange',
  },
];

export type ImprovementCard = {
  id: string;
  title: string;
  detail: string;
  score: number;
  accent: 'violet' | 'coral' | 'orange' | 'pink';
};

export const improvements: ImprovementCard[] = [
  {
    id: 'i1',
    title: 'Fine-Tuning Mechanics',
    detail: 'QLoRA and catastrophic forgetting came up short. A focused pass on PEFT would close this gap quickly.',
    score: 64,
    accent: 'coral',
  },
  {
    id: 'i2',
    title: 'Agent Planning',
    detail: 'Multi-step planning and memory patterns need more depth — especially around failure recovery.',
    score: 58,
    accent: 'violet',
  },
];

export type RecommendedModule = {
  id: string;
  title: string;
  reason: string;
  level: string;
  duration: string;
  accent: 'violet' | 'coral' | 'orange' | 'pink';
};

export const recommendedModules: RecommendedModule[] = [
  {
    id: 'r1',
    title: 'Fine-Tuning & LoRA',
    reason: 'Directly targets your weakest dimension with hands-on PEFT scenarios.',
    level: 'Advanced',
    duration: '50 min',
    accent: 'orange',
  },
  {
    id: 'r2',
    title: 'Agents & Tooling',
    reason: 'Builds the planning and memory intuition your agent answers were missing.',
    level: 'Advanced',
    duration: '55 min',
    accent: 'coral',
  },
  {
    id: 'r3',
    title: 'Retrieval & RAG',
    reason: 'A lighter refresher to keep your retrieval instincts sharp before ramping up.',
    level: 'Foundations',
    duration: '35 min',
    accent: 'pink',
  },
];

export const radarData = dimensionScores.map((d) => ({
  subject: d.subject.split(' ')[0],
  fullMark: 100,
  score: d.score,
}));

export const overallScore = 76;
