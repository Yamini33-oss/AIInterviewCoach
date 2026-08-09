import type { AnswerRecord, InterviewQuestion, SessionState, Feedback } from './types';

export interface LLMEvaluation {
  score: number;
  rubricHits: string[];
  feedback: string;
  followUpQuestion: string | null;
}

export interface LLMConfig {
  provider: 'groq' | 'openai' | 'gemini' | 'mock';
  apiKey: string;
  model: string;
}

function detectConfig(): LLMConfig {
  const groqKey = import.meta.env.VITE_GROQ_API_KEY ?? '';
  const openaiKey = import.meta.env.VITE_OPENAI_API_KEY ?? '';
  const geminiKey = import.meta.env.VITE_GEMINI_API_KEY ?? '';

  if (groqKey) {
    return { provider: 'groq', apiKey: groqKey, model: import.meta.env.VITE_GROQ_MODEL ?? 'llama-3.3-70b-versatile' };
  }
  if (openaiKey) {
    return { provider: 'openai', apiKey: openaiKey, model: import.meta.env.VITE_OPENAI_MODEL ?? 'gpt-4o-mini' };
  }
  if (geminiKey) {
    return { provider: 'gemini', apiKey: geminiKey, model: import.meta.env.VITE_GEMINI_MODEL ?? 'gemini-1.5-flash' };
  }
  return { provider: 'mock', apiKey: '', model: 'mock-evaluator' };
}

export function isLLMConfigured(): boolean {
  return detectConfig().provider !== 'mock';
}

function buildEvaluationPrompt(
  question: InterviewQuestion,
  answer: string,
  session: SessionState,
): string {
  const history = session.answers
    .slice(-3)
    .map((a) => `Q: ${a.prompt}\nA: ${a.answer}\nScore: ${a.score}`)
    .join('\n---\n');

  return `You are an expert technical interviewer evaluating a candidate for an AI engineering role.

CANDIDATE: ${session.candidate.member.name}, ${session.candidate.member.jobRole}, ${session.candidate.member.yearsExperience} years experience.

QUESTION (Day ${question.day}: ${question.dayTitle}, Module: ${question.module}):
${question.prompt}

RUBRIC (what we're looking for):
${question.rubric.map((r, i) => `${i + 1}. ${r}`).join('\n')}

CANDIDATE'S ANSWER:
${answer}

RECENT CONTEXT:
${history || 'This is the first question.'}

Evaluate the answer and respond as JSON ONLY (no markdown, no prose outside JSON):
{
  "score": <0-100 integer>,
  "rubricHits": [<array of rubric items the answer addressed, as strings>],
  "feedback": "<one sentence feedback for the candidate>",
  "followUpQuestion": "<a natural follow-up question string, or null if the answer was sufficient>"
}

Scoring guide: 85+ Expert, 65-84 Proficient, 40-64 Developing, <40 Emerging.
Consider conceptual depth, accuracy, clarity, and whether trade-offs are addressed — not just keyword presence.`;
}

function buildFeedbackPrompt(session: SessionState): string {
  const answers = session.answers
    .map((a) => `Day ${a.day} (${a.dayTitle}): Score ${a.score}/100 — ${a.answer.slice(0, 200)}`)
    .join('\n');

  return `You are an expert interviewer writing a final assessment report.

CANDIDATE: ${session.candidate.member.name}, ${session.candidate.member.jobRole}
QUESTIONS ANSWERED: ${session.answers.length}

ANSWER SUMMARY:
${answers}

Generate a structured feedback report as JSON ONLY:
{
  "summary": "<2-3 sentence overall assessment>",
  "strengths": ["<concise actionable strength>", ...],
  "gaps": ["<concise actionable gap>", ...],
  "next": ["<concise next step recommendation>", ...]
}

Provide 3-5 items in each array. Be specific and actionable.`;
}

async function callGroq(prompt: string, config: LLMConfig): Promise<string> {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 800,
    }),
  });
  if (!res.ok) throw new Error(`Groq API error: ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? '';
}

async function callOpenAI(prompt: string, config: LLMConfig): Promise<string> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 800,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI API error: ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? '';
}

async function callGemini(prompt: string, config: LLMConfig): Promise<string> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${config.model}:generateContent?key=${config.apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 800 },
      }),
    },
  );
  if (!res.ok) throw new Error(`Gemini API error: ${res.status}`);
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
}

function parseJSON(text: string): unknown {
  const cleaned = text.replace(/```json/gi, '').replace(/```/g, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('No JSON found in LLM response');
  return JSON.parse(cleaned.slice(start, end + 1));
}

function mockEvaluate(question: InterviewQuestion, answer: string): LLMEvaluation {
  const text = answer.toLowerCase();
  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;

  const rubricHits: string[] = [];
  let hits = 0;
  for (const item of question.rubric) {
    const keywords = item.toLowerCase().split(/[\s,]+/).filter((w) => w.length > 4).slice(0, 4);
    if (keywords.some((kw) => text.includes(kw))) {
      hits++;
      rubricHits.push(item);
    }
  }

  const rubricRatio = question.rubric.length > 0 ? hits / question.rubric.length : 0;
  let lengthScore = 0;
  if (wordCount >= 80) lengthScore = 30;
  else if (wordCount >= 40) lengthScore = 20;
  else if (wordCount >= 20) lengthScore = 10;

  const score = Math.min(100, Math.round(rubricRatio * 50 + lengthScore + 15));
  const needsFollowUp = score < 60 && question.objectives.length > 1;

  return {
    score,
    rubricHits,
    feedback: score >= 65
      ? `Good understanding of ${question.dayTitle}.`
      : `Your answer on ${question.dayTitle} could use more depth.`,
    followUpQuestion: needsFollowUp
      ? `Can you elaborate on: ${question.objectives[1]}?`
      : null,
  };
}

export async function evaluateAnswer(
  question: InterviewQuestion,
  answer: string,
  session: SessionState,
): Promise<LLMEvaluation> {
  const config = detectConfig();

  if (config.provider === 'mock') {
    return mockEvaluate(question, answer);
  }

  try {
    const prompt = buildEvaluationPrompt(question, answer, session);
    let raw = '';
    if (config.provider === 'groq') raw = await callGroq(prompt, config);
    else if (config.provider === 'openai') raw = await callOpenAI(prompt, config);
    else if (config.provider === 'gemini') raw = await callGemini(prompt, config);

    const parsed = parseJSON(raw) as LLMEvaluation;
    return {
      score: Math.min(100, Math.max(0, Math.round(parsed.score ?? 50))),
      rubricHits: Array.isArray(parsed.rubricHits) ? parsed.rubricHits : [],
      feedback: parsed.feedback ?? '',
      followUpQuestion: parsed.followUpQuestion ?? null,
    };
  } catch {
    return mockEvaluate(question, answer);
  }
}

export async function generateLLMFeedback(session: SessionState): Promise<Partial<Feedback> | null> {
  const config = detectConfig();
  if (config.provider === 'mock') return null;

  try {
    const prompt = buildFeedbackPrompt(session);
    let raw = '';
    if (config.provider === 'groq') raw = await callGroq(prompt, config);
    else if (config.provider === 'openai') raw = await callOpenAI(prompt, config);
    else if (config.provider === 'gemini') raw = await callGemini(prompt, config);

    const parsed = parseJSON(raw) as Partial<Feedback>;
    return {
      summary: parsed.summary ?? '',
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
      gaps: Array.isArray(parsed.gaps) ? parsed.gaps : [],
      next: Array.isArray(parsed.next) ? parsed.next : [],
    };
  } catch {
    return null;
  }
}

export function createAnswerRecord(
  question: InterviewQuestion,
  answer: string,
  evaluation: LLMEvaluation,
): AnswerRecord {
  return {
    questionId: question.id,
    prompt: question.prompt,
    answer,
    score: evaluation.score,
    rubricHits: evaluation.rubricHits,
    day: question.day,
    dayTitle: question.dayTitle,
    module: question.module,
  };
}
