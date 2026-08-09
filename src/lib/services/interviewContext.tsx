import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Candidate, Feedback, InterviewQuestion, ProgressInfo, SessionState } from './types';
import { generateInterviewPlan, generateFollowUp } from './planner';
import { evaluateAnswer, generateLLMFeedback, createAnswerRecord, isLLMConfigured } from './llm';
import { generateFeedback } from './feedback';
import { applyInterviewResults } from './data';
import { getProgress, advanceQuestion, getCurrentQuestion, getCurrentPlannedQuestion, isInterviewComplete } from './interviewEngine';

interface InterviewContextValue {
  candidate: Candidate | null;
  currentQuestion: InterviewQuestion | null;
  currentPlannedQuestion: InterviewQuestion | null;
  plannedQuestions: InterviewQuestion[];
  progress: ProgressInfo | null;
  feedback: Feedback | null;
  status: 'idle' | 'in_progress' | 'loading' | 'completed';
  lastScore: number | null;
  llmActive: boolean;
  startInterview: (candidate: Candidate) => void;
  submitAnswer: (answer: string) => Promise<void>;
  resetInterview: () => void;
  sessionId: string | null;
}

const InterviewContext = createContext<InterviewContextValue | null>(null);

function createSessionId(): string {
  return `sess-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function InterviewProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SessionState | null>(null);
  const [status, setStatus] = useState<'idle' | 'in_progress' | 'loading' | 'completed'>('idle');
  const [lastScore, setLastScore] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const startInterview = useCallback((candidate: Candidate) => {
    const plan = generateInterviewPlan(candidate);
    const newSession: SessionState = {
      sessionId: createSessionId(),
      candidate,
      plan,
      answers: [],
      currentQuestionIndex: 0,
      followUpStack: [],
      status: 'in_progress',
      startedAt: new Date().toISOString(),
    };
    setSession(newSession);
    setFeedback(null);
    setLastScore(null);
    setStatus('in_progress');
  }, []);

  const submitAnswer = useCallback(async (answer: string) => {
    if (!session) return;
    setStatus('loading');

    const question = getCurrentQuestion(session);
    if (!question) {
      setStatus('completed');
      return;
    }

    const evaluation = await evaluateAnswer(question, answer, session);
    const record = createAnswerRecord(question, answer, evaluation);

    const updatedSession: SessionState = {
      ...session,
      answers: [...session.answers, record],
    };

    let nextSession = { ...updatedSession };

    if (evaluation.followUpQuestion) {
      const followUp = generateFollowUp(question, answer, evaluation.score);
      if (followUp) {
        followUp.prompt = evaluation.followUpQuestion;
        nextSession = {
          ...updatedSession,
          followUpStack: [...updatedSession.followUpStack, followUp],
        };
      } else {
        advanceQuestion(nextSession);
      }
    } else {
      advanceQuestion(nextSession);
    }

    setSession(nextSession);
    setLastScore(evaluation.score);

    if (isInterviewComplete(nextSession)) {
      let finalFeedback = generateFeedback(nextSession);
      const llmFeedback = await generateLLMFeedback(nextSession);
      if (llmFeedback) {
        finalFeedback = {
          ...finalFeedback,
          summary: llmFeedback.summary || finalFeedback.summary,
          strengths: (llmFeedback.strengths?.length ?? 0) > 0 ? llmFeedback.strengths! : finalFeedback.strengths,
          gaps: (llmFeedback.gaps?.length ?? 0) > 0 ? llmFeedback.gaps! : finalFeedback.gaps,
          next: (llmFeedback.next?.length ?? 0) > 0 ? llmFeedback.next! : finalFeedback.next,
        };
      }
      setFeedback(finalFeedback);
      // Persist completed interview results back into the candidate store so
      // the Candidates page reflects the actual session outcomes.
      try {
        applyInterviewResults(nextSession, finalFeedback);
      } catch (e) {
        // Do not block UX on persistence errors; log to console for diagnosis.
        // eslint-disable-next-line no-console
        console.error('Failed to apply interview results:', e);
      }
      setStatus('completed');
    } else {
      setStatus('in_progress');
    }
  }, [session]);

  const resetInterview = useCallback(() => {
    setSession(null);
    setFeedback(null);
    setLastScore(null);
    setStatus('idle');
  }, []);

  const currentQuestion = session ? getCurrentQuestion(session) ?? null : null;
  const currentPlannedQuestion = session ? getCurrentPlannedQuestion(session) ?? null : null;
  const progress = session ? getProgress(session) : null;

  const value: InterviewContextValue = {
    candidate: session?.candidate ?? null,
    currentQuestion,
    currentPlannedQuestion,
    plannedQuestions: session?.plan.questions ?? [],
    progress,
    feedback,
    status,
    lastScore,
    llmActive: isLLMConfigured(),
    startInterview,
    submitAnswer,
    resetInterview,
    sessionId: session?.sessionId ?? null,
  };

  return <InterviewContext.Provider value={value}>{children}</InterviewContext.Provider>;
}

export function useInterview(): InterviewContextValue {
  const ctx = useContext(InterviewContext);
  if (!ctx) throw new Error('useInterview must be used within InterviewProvider');
  return ctx;
}
