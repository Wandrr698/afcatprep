import rawYct from './extractedYct.json';
import { CURATED_RECENT_QUESTIONS } from './curatedRecent';
import { Question, SectionId } from '../types';

const yctQuestions = (rawYct as unknown as Question[]).map((q) => ({
  ...q,
  options: q.options.slice(0, 4) as [string, string, string, string],
  correctIndex: (Math.min(3, Math.max(0, Number(q.correctIndex) || 0)) as 0 | 1 | 2 | 3),
}));

// Deduplicate by normalized question stem, preferring curated recent questions (with SVGs/2025)
const seen = new Set<string>();
const combined: Question[] = [];

function normStem(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 80);
}

for (const q of CURATED_RECENT_QUESTIONS) {
  const key = normStem(q.question);
  if (!seen.has(key)) {
    seen.add(key);
    combined.push(q);
  }
}

for (const q of yctQuestions) {
  const key = normStem(q.question);
  if (!seen.has(key)) {
    seen.add(key);
    combined.push(q);
  }
}

export const ALL_QUESTIONS: Question[] = combined;

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export const QUESTIONS_BY_SECTION: Record<SectionId, Question[]> = {
  english: ALL_QUESTIONS.filter((q) => q.section === 'english'),
  gk: ALL_QUESTIONS.filter((q) => q.section === 'gk'),
  maths: ALL_QUESTIONS.filter((q) => q.section === 'maths'),
  reasoning: ALL_QUESTIONS.filter((q) => q.section === 'reasoning'),
};

export interface TopicGroup {
  section: SectionId;
  topic: string;
  questionIds: string[];
  years: number[];
}

export const TOPIC_GROUPS: TopicGroup[] = (() => {
  const map = new Map<string, TopicGroup>();
  for (const q of ALL_QUESTIONS) {
    const k = `${q.section}::${q.topic}`;
    if (!map.has(k)) {
      map.set(k, {
        section: q.section,
        topic: q.topic,
        questionIds: [],
        years: [],
      });
    }
    const g = map.get(k)!;
    g.questionIds.push(q.id);
    if (!g.years.includes(q.year)) {
      g.years.push(q.year);
    }
  }
  return Array.from(map.values()).sort(
    (a, b) => a.section.localeCompare(b.section) || b.questionIds.length - a.questionIds.length
  );
})();
