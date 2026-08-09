import type { Candidate, CurriculumDay, InterviewPlan, InterviewQuestion, Mission, QuestionCategory } from './types';
import { getCurriculumDay, getModuleForDay } from './data';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function classifyMission(mission: Mission): QuestionCategory {
  if (mission.skipped) return 'skipped';
  if (mission.passed === false) return 'struggled';
  if (mission.attempts && mission.attempts >= 4) return 'practiced';
  if (mission.attempts && mission.attempts <= 1) return 'mastered';
  return 'practiced';
}

interface DayAnalysis {
  day: number;
  title: string;
  module: string;
  category: QuestionCategory;
  attempts: number;
  curriculumDay: CurriculumDay;
  priority: number;
}

function analyzeCandidate(candidate: Candidate): DayAnalysis[] {
  const analyses: DayAnalysis[] = [];

  for (const mission of candidate.missions) {
    const curriculumDay = getCurriculumDay(mission.day);
    if (!curriculumDay) continue;

    const category = classifyMission(mission);
    const module = getModuleForDay(mission.day);

    let priority = 0;
    if (category === 'skipped') priority = 100;
    else if (category === 'struggled') priority = 90;
    else if (category === 'practiced') priority = 50;
    else if (category === 'mastered') priority = 20;
    if (curriculumDay.type === 'CAPSTONE') priority += 15;
    if (curriculumDay.type === 'SHIP_IT') priority += 10;

    analyses.push({
      day: mission.day,
      title: curriculumDay.title,
      module,
      category,
      attempts: mission.attempts ?? 0,
      curriculumDay,
      priority,
    });
  }

  return analyses.sort((a, b) => b.priority - a.priority);
}

function buildPrompt(curriculumDay: CurriculumDay, category: QuestionCategory): string {
  const title = curriculumDay.title;
  const obj = curriculumDay.objectives[0] ?? '';

  switch (category) {
    case 'skipped':
      return `Your cohort covered "${title}" on Day ${curriculumDay.day}, but you skipped that mission. Walk me through how you would have approached it — ${obj.toLowerCase()}.`;
    case 'struggled':
      return `On Day ${curriculumDay.day} you worked on "${title}" but didn't pass on the first try. ${obj}. Where did it get difficult, and how would you approach it now?`;
    case 'practiced':
      return `You spent multiple attempts on "${title}" (Day ${curriculumDay.day}). ${obj}. Talk me through your reasoning and any trade-offs you considered.`;
    case 'mastered':
      return `You cleared "${title}" (Day ${curriculumDay.day}) on your first attempt. ${obj}. Explain it as if you were teaching a teammate who is stuck.`;
    default:
      return `Let's discuss "${title}" (Day ${curriculumDay.day}). ${obj}.`;
  }
}

function buildContext(curriculumDay: CurriculumDay, category: QuestionCategory, module: string): string {
  const tools = curriculumDay.tools.slice(0, 3).join(', ');
  const categoryHint =
    category === 'skipped'
      ? 'This topic was skipped during the cohort, so the interviewer is probing self-directed understanding.'
      : category === 'struggled'
        ? 'The candidate struggled here, so the interviewer is checking for growth and reflection.'
        : category === 'mastered'
          ? 'The candidate mastered this quickly — the interviewer is validating depth beyond the rubric.'
          : 'The interviewer is exploring applied understanding of this topic.';

  return `Module: ${module}. Tools you used: ${tools}. ${categoryHint}`;
}

function buildRubric(curriculumDay: CurriculumDay): string[] {
  return curriculumDay.objectives.slice(0, 3).map((o) => o);
}

function makeQuestion(
  analysis: DayAnalysis,
  index: number,
  isFollowUp = false,
  parentQuestionId?: string,
): InterviewQuestion {
  const { curriculumDay, category, module, day, title } = analysis;
  const qIndex = isFollowUp ? `f${index}` : `q${index}`;

  return {
    id: `${day}-${qIndex}`,
    day,
    dayTitle: title,
    module,
    prompt: buildPrompt(curriculumDay, category),
    context: buildContext(curriculumDay, category, module),
    rubric: buildRubric(curriculumDay),
    difficulty: category === 'mastered' ? 3 : category === 'skipped' ? 2 : category === 'struggled' ? 2 : 2,
    objectives: curriculumDay.objectives,
    isFollowUp,
    parentQuestionId,
    category,
  };
}

export function generateInterviewPlan(candidate: Candidate): InterviewPlan {
  const analyses = analyzeCandidate(candidate);

  const coveredDaysSet = new Set<number>();
  const coveredModulesSet = new Set<string>();
  const questions: InterviewQuestion[] = [];

  const highPriority = analyses.filter((a) => a.priority >= 50);
  const lowPriority = analyses.filter((a) => a.priority < 50);

  const ordered = [...shuffle(highPriority), ...shuffle(lowPriority)];

  let qIndex = 0;
  for (const analysis of ordered) {
    if (questions.length >= 10) break;
    if (coveredDaysSet.size >= 6 && coveredDaysSet.has(analysis.day)) continue;

    questions.push(makeQuestion(analysis, qIndex + 1));
    coveredDaysSet.add(analysis.day);
    coveredModulesSet.add(analysis.module);
    qIndex++;
  }

  if (coveredDaysSet.size < 4 || questions.length < 8) {
    for (const analysis of analyses) {
      if (questions.length >= 8 && coveredDaysSet.size >= 4) break;
      if (coveredDaysSet.has(analysis.day)) continue;
      questions.push(makeQuestion(analysis, qIndex + 1));
      coveredDaysSet.add(analysis.day);
      coveredModulesSet.add(analysis.module);
      qIndex++;
    }
  }

  return {
    candidateId: candidate.member.id,
    questions,
    coveredDays: [...coveredDaysSet].sort((a, b) => a - b),
    coveredModules: [...coveredModulesSet],
  };
}

export function generateFollowUp(
  parentQuestion: InterviewQuestion,
  answer: string,
  score: number,
): InterviewQuestion | null {
  const day = getCurriculumDay(parentQuestion.day);
  if (!day) return null;

  const nextObjective = day.objectives.find(
    (o) => !answer.toLowerCase().includes(o.toLowerCase().slice(0, 15)),
  );

  if (score < 50 && day.objectives.length > 1) {
    const missedObjective = day.objectives[1] ?? day.objectives[0];
    return {
      id: `${parentQuestion.day}-f1`,
      day: parentQuestion.day,
      dayTitle: parentQuestion.dayTitle,
      module: parentQuestion.module,
      prompt: `Let's dig deeper into "${parentQuestion.dayTitle}". ${missedObjective}. Can you elaborate on that specific part?`,
      context: `Follow-up on Day ${parentQuestion.day}. The previous answer touched the topic but missed key details. The interviewer is giving you a chance to fill in the gaps.`,
      rubric: day.objectives.slice(1, 3).map((o) => o),
      difficulty: parentQuestion.difficulty,
      objectives: day.objectives,
      isFollowUp: true,
      parentQuestionId: parentQuestion.id,
      category: parentQuestion.category,
    };
  }

  if (score >= 75 && nextObjective) {
    return {
      id: `${parentQuestion.day}-f2`,
      day: parentQuestion.day,
      dayTitle: parentQuestion.dayTitle,
      module: parentQuestion.module,
      prompt: `Strong answer. One more angle on "${parentQuestion.dayTitle}": ${nextObjective}. How does that connect to what you just described?`,
      context: `Follow-up on Day ${parentQuestion.day}. The previous answer was solid — the interviewer is pushing for advanced depth.`,
      rubric: [nextObjective, `Connects ${parentQuestion.dayTitle} concepts to the broader system`],
      difficulty: parentQuestion.difficulty + 1,
      objectives: day.objectives,
      isFollowUp: true,
      parentQuestionId: parentQuestion.id,
      category: parentQuestion.category,
    };
  }

  return null;
}
