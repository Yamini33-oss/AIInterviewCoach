import type { Candidate, Curriculum } from './types';
import candidatesData from '../../../backend/data/candidates.json';
import curriculumData from '../../../backend/data/curriculum.json';

export const curriculum = curriculumData as unknown as Curriculum;

export const candidates = (candidatesData as unknown as { candidates: Candidate[] }).candidates;

export function getCandidateById(id: string): Candidate | undefined {
  return candidates.find((c) => c.member.id === id);
}

export function getCurriculumDay(day: number) {
  return curriculum.days.find((d) => d.day === day);
}

export function getModuleForDay(day: number): string {
  const mod = curriculum.modules.find((m) => m.days.includes(day));
  return mod?.title ?? 'General';
}

export function getModuleNumberForDay(day: number): number {
  const mod = curriculum.modules.find((m) => m.days.includes(day));
  return mod?.n ?? 0;
}

// Apply interview results from a completed session back into the in-memory
// candidate dataset. This updates per-day mission `passed` flags, recomputes
// mission completion counts, and records the latest overall score and timestamp.
import type { SessionState, Feedback } from './types';

export function applyInterviewResults(session: SessionState, feedback: Feedback) {
  const cid = session.candidate.member.id;
  const target = getCandidateById(cid);
  if (!target) return;

  // Map answers by day for quick lookup
  const answersByDay = new Map<number, { score: number }>();
  for (const a of session.answers) answersByDay.set(a.day, { score: a.score });

  for (const m of target.missions) {
    const ans = answersByDay.get(m.day);
    if (ans) {
      // Consider a mission passed if the interview answer score is >= 65 (Proficient+)
      // This threshold mirrors existing banding logic used elsewhere.
      m.passed = ans.score >= 65;
    }
  }

  // Update signals
  target.signals.missionsCompleted = target.missions.filter((m) => m.passed).length;

  // Record latest interview summary
  target.latestInterview = {
    overallScore: feedback.overallScore,
    completedAt: new Date().toISOString(),
  };
}
