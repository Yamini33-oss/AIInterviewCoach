export interface InterviewSession {
  id: string;
  candidateId: string;
  trackId: string;
  startedAt: string;
  status: 'in_progress' | 'completed' | 'abandoned';
}

export interface Question {
  id: string;
  prompt: string;
  context: string;
  rubric: string[];
  difficulty: number;
}

export interface FeedbackReport {
  interviewId: string;
  overallScore: number;
  dimensions: Array<{ subject: string; score: number; band: string }>;
  strengths: Array<{ title: string; detail: string; score: number }>;
  improvements: Array<{ title: string; detail: string; score: number }>;
  recommendedModules: Array<{ title: string; reason: string }>;
}
