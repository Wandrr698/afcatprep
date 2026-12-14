import {
  ALL_QUESTIONS,
  QUESTION_BY_ID,
  QUESTIONS_BY_SECTION,
} from '../data/questionBank';
import { Question, SectionId, TestDefinition } from '../types';

// Deterministic pseudo-random generator so test sets stay stable across reloads
function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (1664525 * s + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Interleave topics within a section so each 10-Q slice has rich topic variety
function diversifySectionPool(questions: Question[], seed: number): Question[] {
  // Sort primarily newest-first in blocks, then interleave by topic
  const byTopic = new Map<string, Question[]>();
  const sorted = [...questions].sort((a, b) => b.year - a.year);
  for (const q of sorted) {
    if (!byTopic.has(q.topic)) byTopic.set(q.topic, []);
    byTopic.get(q.topic)!.push(q);
  }
  const buckets = Array.from(byTopic.values()).map((b) => {
    // Keep top recent questions slightly biased near front, shuffle within tiers
    const recent = seededShuffle(
      b.filter((q) => q.year >= 2022),
      seed + 11
    );
    const older = seededShuffle(
      b.filter((q) => q.year < 2022),
      seed + 37
    );
    return [...recent, ...older];
  });

  const result: Question[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const bucket of buckets) {
      if (bucket.length > 0) {
        result.push(bucket.shift()!);
        added = true;
      }
    }
  }
  return result;
}

const MINI_TITLES = [
  '2025 Latest Pattern Drill',
  '2024–25 Tactical Mix',
  'Air Warrior Sprint',
  'Flying Branch Qualifier',
  'Ground Duty Standard',
  'Defence & Aptitude Mix',
  'Accuracy & Speed Booster',
  'High-Yield PYQ Set',
  'Officer Readiness Mock',
  'Combined Arms Drill',
  'Precision & Logic Mix',
  'Static + Quant Power Set',
  'Mid-Term Revision Mock',
  'Verbal & Reasoning Edge',
  'Classic AFCAT Combo',
  'Speed Calculation Drill',
  'PYQ Challenger Set',
  'Core Concept Check',
  'Rapid Fire Squadron',
  'Heritage PYQ Archive I',
  'Heritage PYQ Archive II',
  'Final Countdown Mock I',
  'Final Countdown Mock II',
];

export const MINI_AFCAT_TESTS: TestDefinition[] = (() => {
  const engPool = diversifySectionPool(QUESTIONS_BY_SECTION.english, 101);
  const gkPool = diversifySectionPool(QUESTIONS_BY_SECTION.gk, 202);
  const mathPool = diversifySectionPool(QUESTIONS_BY_SECTION.maths, 303);
  const reasPool = diversifySectionPool(QUESTIONS_BY_SECTION.reasoning, 404);

  const count = Math.min(
    23,
    Math.floor(engPool.length / 10),
    Math.floor(gkPool.length / 10),
    Math.floor(mathPool.length / 10),
    Math.floor(reasPool.length / 10)
  );

  const tests: TestDefinition[] = [];
  for (let i = 0; i < count; i++) {
    const sliceEng = engPool.slice(i * 10, (i + 1) * 10);
    const sliceGk = gkPool.slice(i * 10, (i + 1) * 10);
    const sliceMath = mathPool.slice(i * 10, (i + 1) * 10);
    const sliceReas = reasPool.slice(i * 10, (i + 1) * 10);

    const qs = [...sliceEng, ...sliceGk, ...sliceMath, ...sliceReas];
    const years = qs.map((q) => q.year);
    const minY = Math.min(...years);
    const maxY = Math.max(...years);

    tests.push({
      id: `mini_afcat_${i + 1}`,
      title: `Mini AFCAT #${String(i + 1).padStart(2, '0')} — ${MINI_TITLES[i] || 'PYQ Mix'}`,
      subtitle: `10 English • 10 GK • 10 Maths • 10 Reasoning (${minY}–${maxY} PYQs)`,
      mode: 'mini-afcat',
      durationMinutes: 48,
      questionIds: qs.map((q) => q.id),
      sectionsIncluded: ['english', 'gk', 'maths', 'reasoning'],
      badge: i < 2 ? 'Latest 2024–25' : i < 6 ? 'High Yield' : 'PYQ Archive',
    });
  }
  return tests;
})();

export const SECTIONAL_TESTS: TestDefinition[] = (() => {
  const specs: Array<{
    section: SectionId;
    label: string;
    qPerTest: number;
    durationMinutes: number;
    maxSets: number;
    seed: number;
  }> = [
    { section: 'english', label: 'Verbal Ability in English', qPerTest: 25, durationMinutes: 25, maxSets: 8, seed: 501 },
    { section: 'gk', label: 'General Awareness (GK)', qPerTest: 25, durationMinutes: 18, maxSets: 10, seed: 602 },
    { section: 'maths', label: 'Numerical Ability (Maths)', qPerTest: 20, durationMinutes: 30, maxSets: 8, seed: 703 },
    { section: 'reasoning', label: 'Reasoning & Military Aptitude', qPerTest: 25, durationMinutes: 25, maxSets: 8, seed: 804 },
  ];

  const tests: TestDefinition[] = [];
  for (const spec of specs) {
    const pool = diversifySectionPool(QUESTIONS_BY_SECTION[spec.section], spec.seed);
    const numSets = Math.min(spec.maxSets, Math.floor(pool.length / spec.qPerTest));
    for (let i = 0; i < numSets; i++) {
      const slice = pool.slice(i * spec.qPerTest, (i + 1) * spec.qPerTest);
      const minY = Math.min(...slice.map((q) => q.year));
      const maxY = Math.max(...slice.map((q) => q.year));
      tests.push({
        id: `sec_${spec.section}_${i + 1}`,
        title: `${spec.label} — Timed Set ${i + 1}`,
        subtitle: `${spec.qPerTest} Questions • ${spec.durationMinutes} Mins • ${minY}–${maxY} PYQs`,
        mode: 'sectional',
        section: spec.section,
        durationMinutes: spec.durationMinutes,
        questionIds: slice.map((q) => q.id),
        sectionsIncluded: [spec.section],
        badge: i === 0 ? '2024–25 Focus' : undefined,
      });
    }
  }
  return tests;
})();

export const FULL_PYQ_MOCKS: TestDefinition[] = (() => {
  const eng = diversifySectionPool(QUESTIONS_BY_SECTION.english, 911);
  const gk = diversifySectionPool(QUESTIONS_BY_SECTION.gk, 922);
  const math = diversifySectionPool(QUESTIONS_BY_SECTION.maths, 933);
  const reas = diversifySectionPool(QUESTIONS_BY_SECTION.reasoning, 944);

  const labels = [
    { title: 'Full AFCAT Mock #1 — 2024–25 Blueprint', badge: 'Latest Pattern' },
    { title: 'Full AFCAT Mock #2 — 2022–23 Blueprint', badge: 'Recommended' },
    { title: 'Full AFCAT Mock #3 — 2019–21 Classic', badge: 'Full 100 Qs' },
    { title: 'Full AFCAT Mock #4 — 2011–18 Marathon', badge: 'PYQ Archive' },
  ];

  const mocks: TestDefinition[] = [];
  for (let i = 0; i < 4; i++) {
    const eSlice = eng.slice(i * 30, (i + 1) * 30);
    const gSlice = gk.slice(i * 25, (i + 1) * 25);
    const mSlice = math.slice(i * 20, (i + 1) * 20);
    const rSlice = reas.slice(i * 25, (i + 1) * 25);
    if (eSlice.length < 30 || gSlice.length < 25 || mSlice.length < 20 || rSlice.length < 25) break;
    const qs = [...eSlice, ...gSlice, ...mSlice, ...rSlice];
    mocks.push({
      id: `full_afcat_${i + 1}`,
      title: labels[i].title,
      subtitle: '30 English • 25 GK • 20 Maths • 25 Reasoning (Official 300 Marks)',
      mode: 'full-pyq',
      durationMinutes: 120,
      questionIds: qs.map((q) => q.id),
      sectionsIncluded: ['english', 'gk', 'maths', 'reasoning'],
      badge: labels[i].badge,
    });
  }
  return mocks;
})();

export function buildCustomMiniTest(
  perSectionCount: number,
  attemptedIds: Set<string>,
  prioritizeUnattempted: boolean,
  selectedSections: SectionId[] = ['english', 'gk', 'maths', 'reasoning']
): TestDefinition {
  const picked: Question[] = [];
  const seed = Date.now() % 100000;

  for (const sec of selectedSections) {
    let pool = seededShuffle(QUESTIONS_BY_SECTION[sec], seed + sec.length * 17);
    if (prioritizeUnattempted) {
      const fresh = pool.filter((q) => !attemptedIds.has(q.id));
      const old = pool.filter((q) => attemptedIds.has(q.id));
      pool = [...fresh, ...old];
    }
    picked.push(...pool.slice(0, perSectionCount));
  }

  const totalQs = picked.length;
  const durationMinutes = Math.max(10, Math.round(totalQs * 1.2));

  return {
    id: `custom_mini_${Date.now()}`,
    title: `Custom Mini AFCAT (${totalQs} Qs)`,
    subtitle: `${perSectionCount} Qs × ${selectedSections.length} sections • ${durationMinutes} Mins`,
    mode: 'mini-afcat',
    durationMinutes,
    questionIds: picked.map((q) => q.id),
    sectionsIncluded: selectedSections,
    badge: 'Custom Generated',
  };
}

export function buildTopicTest(
  section: SectionId,
  topic: string,
  questionIds: string[],
  timed: boolean,
  maxQuestions = 25
): TestDefinition {
  const ordered = seededShuffle(
    questionIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean),
    topic.length * 97 + questionIds.length
  );
  const chosen = timed ? ordered.slice(0, Math.min(maxQuestions, ordered.length)) : ordered;
  const durationMinutes = timed ? Math.max(8, Math.ceil(chosen.length * 1.2)) : 0;

  return {
    id: `topic_${section}_${topic.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${timed ? 'timed' : 'study'}`,
    title: `${topic} — ${timed ? 'Timed Sprint' : 'Study Mode'}`,
    subtitle: `${chosen.length} PYQs${timed ? ` • ${durationMinutes} Mins` : ' • Untimed with instant solutions'}`,
    mode: timed ? 'topic-timed' : 'topic-practice',
    section,
    topic,
    durationMinutes,
    questionIds: chosen.map((q) => q.id),
    sectionsIncluded: [section],
  };
}

export function getQuestionsForTest(test: TestDefinition): Question[] {
  return test.questionIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
}

export const BANK_STATS = {
  total: ALL_QUESTIONS.length,
  bySection: {
    english: QUESTIONS_BY_SECTION.english.length,
    gk: QUESTIONS_BY_SECTION.gk.length,
    maths: QUESTIONS_BY_SECTION.maths.length,
    reasoning: QUESTIONS_BY_SECTION.reasoning.length,
  },
  yearRange: `${Math.min(...ALL_QUESTIONS.map((q) => q.year))}–${Math.max(...ALL_QUESTIONS.map((q) => q.year))}`,
};
