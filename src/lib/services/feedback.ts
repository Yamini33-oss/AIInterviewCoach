import type { AnswerRecord, DimensionScore, Feedback, ImprovementCard, RecommendedModule, SessionState, StrengthCard } from './types';
import { getCurriculumDay, getModuleForDay } from './data';

function getBand(score: number): string {
  if (score >= 85) return 'Expert';
  if (score >= 65) return 'Proficient';
  if (score >= 40) return 'Developing';
  return 'Emerging';
}

function pickAccent(index: number): 'violet' | 'coral' | 'orange' | 'pink' {
  const accents: Array<'violet' | 'coral' | 'orange' | 'pink'> = ['violet', 'coral', 'orange', 'pink'];
  return accents[index % accents.length];
}

function groupByModule(answers: AnswerRecord[]): Map<string, AnswerRecord[]> {
  const map = new Map<string, AnswerRecord[]>();
  for (const a of answers) {
    const list = map.get(a.module) ?? [];
    list.push(a);
    map.set(a.module, list);
  }
  return map;
}

export function generateFeedback(state: SessionState): Feedback {
  const answers = state.answers;
  const byModule = groupByModule(answers);

  const dimensions: DimensionScore[] = [];
  for (const [module, moduleAnswers] of byModule) {
    const avg = Math.round(moduleAnswers.reduce((sum, a) => sum + a.score, 0) / moduleAnswers.length);
    dimensions.push({ subject: module, score: avg, band: getBand(avg) });
  }
  dimensions.sort((a, b) => b.score - a.score);

  const overallScore = Math.round(answers.reduce((sum, a) => sum + a.score, 0) / Math.max(answers.length, 1));

  const sorted = [...answers].sort((a, b) => b.score - a.score);
  const top = sorted.slice(0, 3).filter((a) => a.score >= 65);
  const bottom = sorted.slice().reverse().slice(0, 3).filter((a) => a.score < 65);

  const strengthCards: StrengthCard[] = top.map((a, i) => ({
    id: `s${i + 1}`,
    title: a.dayTitle,
    detail: `Strong grasp of ${a.module} concepts — you addressed ${a.rubricHits.length} of the rubric points with clarity.`,
    score: a.score,
    accent: pickAccent(i),
  }));

  const improvementCards: ImprovementCard[] = bottom.map((a, i) => ({
    id: `i${i + 1}`,
    title: a.dayTitle,
    detail: `Your answer on ${a.dayTitle} missed key rubric points. A focused review of ${a.module} would close this gap.`,
    score: a.score,
    accent: pickAccent(i + 2),
  }));

  const strengthsText = top.map((a) => `${a.dayTitle} (${a.module}) — scored ${a.score}/100`);
  const gapsText = bottom.map((a) => `${a.dayTitle} (${a.module}) — scored ${a.score}/100`);

  const skippedDays = state.candidate.missions
    .filter((m) => m.skipped)
    .map((m) => m.day);

  const lowScoringDays = bottom.map((a) => a.day);
  const daysToRevisit = [...new Set([...skippedDays, ...lowScoringDays])].slice(0, 5);

  const nextText = daysToRevisit.map((day) => {
    const cd = getCurriculumDay(day);
    return cd ? `Day ${day}: ${cd.title}` : `Day ${day}`;
  });

  const recommendedModules: RecommendedModule[] = daysToRevisit.slice(0, 3).map((day, i) => {
    const cd = getCurriculumDay(day);
    const module = getModuleForDay(day);
    return {
      id: `r${i + 1}`,
      title: cd?.title ?? `Day ${day}`,
      reason: module
        ? `Revisit this ${cd?.type ?? 'topic'} from the ${module} module to strengthen your foundation.`
        : `Revisit this topic to strengthen your foundation.`,
      level: cd?.type === 'CAPSTONE' || cd?.type === 'SHIP_IT' ? 'Advanced' : cd?.type === 'SETUP' ? 'Foundations' : 'Intermediate',
      duration: cd ? `${30 + (day % 3) * 5} min` : '30 min',
      accent: pickAccent(i + 1),
    };
  });

  const name = state.candidate.member.name;
  const jobRole = state.candidate.member.jobRole;
  const topModule = dimensions[0];
  const bottomModule = dimensions[dimensions.length - 1];

  const summary =
    `${name} (${jobRole}) completed a ${answers.length}-question interview covering ` +
    `${dimensions.length} curriculum modules. Overall score: ${overallScore}/100 (${getBand(overallScore)}). ` +
    topModule
      ? `Strongest in ${topModule.subject} (${topModule.score}/100).`
      : '' +
        bottomModule
          ? ` Most growth needed in ${bottomModule.subject} (${bottomModule.score}/100).`
          : '';

  const durationMs = Date.now() - new Date(state.startedAt).getTime();
  const durationMin = Math.max(1, Math.round(durationMs / 60000));
  const duration = `${durationMin} min`;

  return {
    summary: summary.trim(),
    strengths: strengthsText.length > 0 ? strengthsText : ['Completed all interview questions'],
    gaps: gapsText.length > 0 ? gapsText : ['No significant gaps detected'],
    next: nextText.length > 0 ? nextText : ['Continue with the next curriculum module'],
    overallScore,
    dimensions,
    strengthCards,
    improvementCards,
    recommendedModules,
    duration,
    questionCount: answers.length,
    trackCount: dimensions.length,
  };
}
