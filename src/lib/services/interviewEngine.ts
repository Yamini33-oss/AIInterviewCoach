import type { AnswerRecord, InterviewQuestion, ProgressInfo, SessionState } from './types';

export function scoreAnswer(question: InterviewQuestion, answer: string): { score: number; rubricHits: string[] } {
  const text = answer.toLowerCase();
  const trimmed = answer.trim();
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;

  const rubricHits: string[] = [];
  let rubricScore = 0;

  for (const rubricItem of question.rubric) {
    const keywords = rubricItem
      .toLowerCase()
      .split(/[\s,]+/)
      .filter((w) => w.length > 4)
      .slice(0, 4);

    const hit = keywords.some((kw) => text.includes(kw));
    if (hit) {
      rubricScore += 1;
      rubricHits.push(rubricItem);
    }
  }

  const rubricRatio = question.rubric.length > 0 ? rubricScore / question.rubric.length : 0;

  let lengthScore = 0;
  if (wordCount >= 80) lengthScore = 30;
  else if (wordCount >= 40) lengthScore = 20;
  else if (wordCount >= 20) lengthScore = 10;
  else if (wordCount >= 10) lengthScore = 5;

  const objectiveHits = question.objectives.filter((o) => {
    const keywords = o.toLowerCase().split(/[\s,]+/).filter((w) => w.length > 5).slice(0, 3);
    return keywords.some((kw) => text.includes(kw));
  }).length;

  const objectiveBonus = Math.min(objectiveHits * 8, 24);

  const categoryBonus =
    question.category === 'mastered' && rubricRatio >= 0.6
      ? 6
      : question.category === 'skipped' && rubricRatio >= 0.3
        ? 8
        : 0;

  const raw = rubricRatio * 46 + lengthScore + objectiveBonus + categoryBonus;
  const score = Math.min(100, Math.max(0, Math.round(raw)));

  return { score, rubricHits };
}

export function recordAnswer(state: SessionState, question: InterviewQuestion, answer: string): AnswerRecord {
  const { score, rubricHits } = scoreAnswer(question, answer);
  const record: AnswerRecord = {
    questionId: question.id,
    prompt: question.prompt,
    answer,
    score,
    rubricHits,
    day: question.day,
    dayTitle: question.dayTitle,
    module: question.module,
  };
  state.answers.push(record);
  return record;
}

export function getCurrentQuestion(state: SessionState): InterviewQuestion | undefined {
  if (state.followUpStack.length > 0) {
    return state.followUpStack[state.followUpStack.length - 1];
  }
  return state.plan.questions[state.currentQuestionIndex];
}

export function getCurrentPlannedQuestion(state: SessionState): InterviewQuestion | undefined {
  if (state.followUpStack.length > 0) {
    const followUp = state.followUpStack[state.followUpStack.length - 1];
    const parent = state.plan.questions.find((q) => q.id === followUp.parentQuestionId);
    return parent ?? state.plan.questions[state.currentQuestionIndex];
  }
  return state.plan.questions[state.currentQuestionIndex];
}

export function getProgress(state: SessionState): ProgressInfo {
  const total = state.plan.questions.length;
  const answered = state.answers.length;
  const current = Math.min(answered + 1, total);
  const question = getCurrentQuestion(state);

  const difficultyLabel =
    !question ? 'Medium'
    : question.difficulty >= 4 ? 'Hard'
    : question.difficulty >= 3 ? 'Medium-Hard'
    : question.difficulty >= 2 ? 'Medium'
    : 'Warm-up';

  return {
    current,
    total,
    moduleLabel: question?.module ?? '',
    dayTitle: question?.dayTitle ?? '',
    difficulty: difficultyLabel,
    answeredCount: answered,
  };
}

export function isInterviewComplete(state: SessionState): boolean {
  return state.currentQuestionIndex >= state.plan.questions.length && state.followUpStack.length === 0;
}

export function advanceQuestion(state: SessionState): void {
  if (state.followUpStack.length > 0) {
    state.followUpStack.pop();
    return;
  }
  state.currentQuestionIndex += 1;
}
