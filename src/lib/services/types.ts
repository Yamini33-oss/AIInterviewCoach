export interface CandidateMember {
  id: string;
  name: string;
  jobRole: string;
  yearsExperience: number;
  education: string;
  status: string;
}

export interface Mission {
  day: number;
  title: string;
  passed?: boolean;
  attempts?: number;
  skipped?: boolean;
}

export interface CandidateSignals {
  commitDays: number;
  missionsCompleted: number;
  missionsFirstTry: number;
}

export interface Candidate {
  member: CandidateMember;
  missions: Mission[];
  signals: CandidateSignals;
  latestInterview?: {
    overallScore: number;
    completedAt: string;
  };
}

export interface CurriculumDay {
  day: number;
  title: string;
  type: string;
  tools: string[];
  objectives: string[];
}

export interface CurriculumModule {
  n: number;
  title: string;
  days: number[];
}

export interface Curriculum {
  cohort: string;
  modules: CurriculumModule[];
  days: CurriculumDay[];
}

export type QuestionCategory = 'mastered' | 'practiced' | 'struggled' | 'skipped' | 'capstone';

export interface InterviewQuestion {
  id: string;
  day: number;
  dayTitle: string;
  module: string;
  prompt: string;
  context: string;
  rubric: string[];
  difficulty: number;
  objectives: string[];
  isFollowUp: boolean;
  parentQuestionId?: string;
  category: QuestionCategory;
}

export interface InterviewPlan {
  candidateId: string;
  questions: InterviewQuestion[];
  coveredDays: number[];
  coveredModules: string[];
}

export interface AnswerRecord {
  questionId: string;
  prompt: string;
  answer: string;
  score: number;
  rubricHits: string[];
  day: number;
  dayTitle: string;
  module: string;
}

export interface SessionState {
  sessionId: string;
  candidate: Candidate;
  plan: InterviewPlan;
  answers: AnswerRecord[];
  currentQuestionIndex: number;
  followUpStack: InterviewQuestion[];
  status: 'in_progress' | 'completed';
  startedAt: string;
}

export interface ProgressInfo {
  current: number;
  total: number;
  moduleLabel: string;
  dayTitle: string;
  difficulty: string;
  answeredCount: number;
}

export interface DimensionScore {
  subject: string;
  score: number;
  band: string;
}

export interface StrengthCard {
  id: string;
  title: string;
  detail: string;
  score: number;
  accent: 'violet' | 'coral' | 'orange' | 'pink';
}

export interface ImprovementCard {
  id: string;
  title: string;
  detail: string;
  score: number;
  accent: 'violet' | 'coral' | 'orange' | 'pink';
}

export interface RecommendedModule {
  id: string;
  title: string;
  reason: string;
  level: string;
  duration: string;
  accent: 'violet' | 'coral' | 'orange' | 'pink';
}

export interface Feedback {
  summary: string;
  strengths: string[];
  gaps: string[];
  next: string[];
  overallScore: number;
  dimensions: DimensionScore[];
  strengthCards: StrengthCard[];
  improvementCards: ImprovementCard[];
  recommendedModules: RecommendedModule[];
  duration: string;
  questionCount: number;
  trackCount: number;
}

export interface InterviewResponse {
  reply: string;
  done: boolean;
  feedback?: Feedback;
  question?: InterviewQuestion;
  progress?: ProgressInfo;
  answerScore?: number;
}

export interface StartRequest {
  sessionId: string;
  candidate: Candidate;
}

export interface TurnRequest {
  sessionId: string;
  message: string;
}

export type InterviewRequest = StartRequest | TurnRequest;
