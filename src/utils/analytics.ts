import {
  Question,
  QuestionAttempt,
  SectionId,
  SectionMetrics,
  TestDefinition,
  TestResult,
  TopicMetrics,
} from '../types';

export const SECTION_META: Record<
  SectionId,
  {
    id: SectionId;
    name: string;
    shortName: string;
    badgeClass: string;
    barColor: string;
    accentHex: string;
    afcatWeight: number;
  }
> = {
  english: {
    id: 'english',
    name: 'Verbal Ability in English',
    shortName: 'English',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    barColor: 'bg-indigo-600',
    accentHex: '#4f46e5',
    afcatWeight: 30,
  },
  gk: {
    id: 'gk',
    name: 'General Awareness',
    shortName: 'General Awareness',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    barColor: 'bg-amber-500',
    accentHex: '#d97706',
    afcatWeight: 25,
  },
  maths: {
    id: 'maths',
    name: 'Numerical Ability',
    shortName: 'Numerical Ability',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    barColor: 'bg-emerald-600',
    accentHex: '#059669',
    afcatWeight: 20,
  },
  reasoning: {
    id: 'reasoning',
    name: 'Reasoning & Military Aptitude',
    shortName: 'Reasoning',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    barColor: 'bg-sky-600',
    accentHex: '#0284c7',
    afcatWeight: 25,
  },
};

export function computeTestResult(
  test: TestDefinition,
  questions: Question[],
  attempts: Record<string, QuestionAttempt>,
  totalTimeSeconds: number
): TestResult {
  const sectionMap = new Map<SectionId, SectionMetrics>();
  const topicMap = new Map<string, TopicMetrics>();

  let attempted = 0;
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  for (const q of questions) {
    if (!sectionMap.has(q.section)) {
      sectionMap.set(q.section, {
        section: q.section,
        total: 0,
        attempted: 0,
        correct: 0,
        wrong: 0,
        skipped: 0,
        score: 0,
        maxScore: 0,
        accuracy: 0,
        timeSpentSeconds: 0,
      });
    }
    const topicKey = `${q.section}::${q.topic}`;
    if (!topicMap.has(topicKey)) {
      topicMap.set(topicKey, {
        topic: q.topic,
        section: q.section,
        total: 0,
        attempted: 0,
        correct: 0,
        wrong: 0,
        accuracy: 0,
        timeSpentSeconds: 0,
      });
    }

    const sec = sectionMap.get(q.section)!;
    const top = topicMap.get(topicKey)!;
    const att = attempts[q.id];
    const timeSpent = att?.timeSpentSeconds ?? 0;

    sec.total += 1;
    sec.maxScore += 3;
    sec.timeSpentSeconds += timeSpent;

    top.total += 1;
    top.timeSpentSeconds += timeSpent;

    if (att && att.selectedOption !== null) {
      attempted += 1;
      sec.attempted += 1;
      top.attempted += 1;

      if (att.selectedOption === q.correctIndex) {
        correct += 1;
        sec.correct += 1;
        sec.score += 3;
        top.correct += 1;
      } else {
        wrong += 1;
        sec.wrong += 1;
        sec.score -= 1;
        top.wrong += 1;
      }
    } else {
      skipped += 1;
      sec.skipped += 1;
    }
  }

  const sectionOrder: SectionId[] = ['english', 'gk', 'maths', 'reasoning'];
  const sectionBreakdown = sectionOrder
    .filter((s) => sectionMap.has(s))
    .map((s) => {
      const m = sectionMap.get(s)!;
      m.accuracy = m.attempted > 0 ? Math.round((m.correct / m.attempted) * 100) : 0;
      return m;
    });

  const topicBreakdown = Array.from(topicMap.values())
    .map((t) => ({
      ...t,
      accuracy: t.attempted > 0 ? Math.round((t.correct / t.attempted) * 100) : 0,
    }))
    .sort((a, b) => a.section.localeCompare(b.section) || b.total - a.total);

  const score = correct * 3 - wrong;
  const maxScore = questions.length * 3;
  const percentage = maxScore > 0 ? Math.round((score / maxScore) * 1000) / 10 : 0;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  return {
    id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    testId: test.id,
    testTitle: test.title,
    mode: test.mode,
    completedAt: new Date().toISOString(),
    totalQuestions: questions.length,
    attempted,
    correct,
    wrong,
    skipped,
    score,
    maxScore,
    percentage,
    accuracy,
    totalTimeSeconds,
    durationLimitSeconds: test.durationMinutes * 60,
    sectionBreakdown,
    topicBreakdown,
    attempts,
    questionIds: questions.map((q) => q.id),
  };
}

export function formatDuration(totalSeconds: number): string {
  const secs = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(secs / 3600);
  const mins = Math.floor((secs % 3600) / 60);
  const rem = secs % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}
