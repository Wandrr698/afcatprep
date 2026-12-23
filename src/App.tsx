import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  Flame,
  Play,
  RotateCcw,
  Search,
  Shield,
  Shuffle,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Navbar, NavTab } from './components/Navbar';
import { OverallAnalytics } from './components/OverallAnalytics';
import { ResultAnalysis } from './components/ResultAnalysis';
import { TestRunner } from './components/TestRunner';
import { TOPIC_GROUPS } from './data/questionBank';
import { Question, QuestionAttempt, SectionId, TestDefinition, TestResult } from './types';
import { computeTestResult, SECTION_META } from './utils/analytics';
import {
  BANK_STATS,
  buildCustomMiniTest,
  buildTopicTest,
  FULL_PYQ_MOCKS,
  getQuestionsForTest,
  MINI_AFCAT_TESTS,
  SECTIONAL_TESTS,
} from './utils/testBuilder';

const STORAGE_RESULTS_KEY = 'afcat_prep_results_v1';
const STORAGE_BOOKMARKS_KEY = 'afcat_prep_bookmarks_v1';

type ActiveScreen =
  | { kind: 'browse' }
  | { kind: 'running'; test: TestDefinition; questions: Question[] }
  | { kind: 'result'; result: TestResult };

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [screen, setScreen] = useState<ActiveScreen>({ kind: 'browse' });

  const [results, setResults] = useState<TestResult[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_RESULTS_KEY);
      return raw ? (JSON.parse(raw) as TestResult[]) : [];
    } catch {
      return [];
    }
  });

  const [bookmarks, setBookmarks] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });

  const [sectionalFilter, setSectionalFilter] = useState<SectionId | 'all' | 'full'>('all');
  const [topicSectionFilter, setTopicSectionFilter] = useState<SectionId | 'all'>('all');
  const [topicSearch, setTopicSearch] = useState('');

  const [customPerSection, setCustomPerSection] = useState<number>(10);
  const [customFreshOnly, setCustomFreshOnly] = useState<boolean>(true);
  const [customSections, setCustomSections] = useState<SectionId[]>([
    'english',
    'gk',
    'maths',
    'reasoning',
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RESULTS_KEY, JSON.stringify(results));
    } catch {
      // ignore storage quota errors
    }
  }, [results]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(Array.from(bookmarks)));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  const attemptedQuestionIds = useMemo(() => {
    const set = new Set<string>();
    for (const r of results) {
      for (const [qid, att] of Object.entries(r.attempts)) {
        if (att.selectedOption !== null) set.add(qid);
      }
    }
    return set;
  }, [results]);

  const latestResultByTestId = useMemo(() => {
    const map = new Map<string, TestResult>();
    for (const r of results) {
      if (!map.has(r.testId)) map.set(r.testId, r);
    }
    return map;
  }, [results]);

  const topicAccuracyMap = useMemo(() => {
    const map = new Map<string, { correct: number; attempted: number }>();
    for (const r of results) {
      for (const t of r.topicBreakdown) {
        const key = `${t.section}::${t.topic}`;
        const prev = map.get(key) ?? { correct: 0, attempted: 0 };
        map.set(key, {
          correct: prev.correct + t.correct,
          attempted: prev.attempted + t.attempted,
        });
      }
    }
    return map;
  }, [results]);

  const toggleBookmark = (questionId: string) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  const startTest = (test: TestDefinition, explicitQuestions?: Question[]) => {
    const qs = explicitQuestions ?? getQuestionsForTest(test);
    if (qs.length === 0) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScreen({ kind: 'running', test, questions: qs });
  };

  const handleTestComplete = (
    attempts: Record<string, QuestionAttempt>,
    totalTimeSeconds: number
  ) => {
    if (screen.kind !== 'running') return;
    const result = computeTestResult(
      screen.test,
      screen.questions,
      attempts,
      totalTimeSeconds
    );
    setResults((prev) => [result, ...prev]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScreen({ kind: 'result', result });
  };

  const handleClearHistory = () => {
    if (
      window.confirm(
        'Clear all completed test history and analytics? Your saved bookmarks will be kept.'
      )
    ) {
      setResults([]);
    }
  };

  if (screen.kind === 'running') {
    return (
      <TestRunner
        test={screen.test}
        questions={screen.questions}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
        onComplete={handleTestComplete}
        onExit={() => setScreen({ kind: 'browse' })}
      />
    );
  }

  if (screen.kind === 'result') {
    return (
      <div className="min-h-screen bg-[#f4f4f6] text-zinc-900 transition-colors duration-300 dark:bg-black dark:text-zinc-100">
        <Navbar
          activeTab={activeTab}
          onNavigate={(tab) => {
            setActiveTab(tab);
            setScreen({ kind: 'browse' });
          }}
          totalQuestions={BANK_STATS.total}
          completedCount={results.length}
        />
        <ResultAnalysis
          result={screen.result}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
          onBack={() => setScreen({ kind: 'browse' })}
          onRetryWrong={(test, qs) => startTest(test, qs)}
        />
      </div>
    );
  }

  const filteredTopics = TOPIC_GROUPS.filter((g) => {
    if (topicSectionFilter !== 'all' && g.section !== topicSectionFilter) return false;
    if (topicSearch.trim()) {
      const q = topicSearch.trim().toLowerCase();
      if (
        !g.topic.toLowerCase().includes(q) &&
        !SECTION_META[g.section].name.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  const nextRecommendedMini =
    MINI_AFCAT_TESTS.find((t) => !latestResultByTestId.has(t.id)) ?? MINI_AFCAT_TESTS[0];

  const toggleCustomSection = (sec: SectionId) => {
    setCustomSections((prev) => {
      if (prev.includes(sec)) {
        return prev.length > 1 ? prev.filter((s) => s !== sec) : prev;
      }
      return [...prev, sec];
    });
  };

  const renderTestCard = (test: TestDefinition, idx = 0) => {
    const prevResult = latestResultByTestId.get(test.id);
    const secMeta = test.section ? SECTION_META[test.section] : null;

    return (
      <div
        key={test.id}
        style={{ animationDelay: `${Math.min(idx * 35, 280)}ms` }}
        className="animate-nothing-rise flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-black/25 dark:border-white/10 dark:bg-[#0c0c0e] dark:hover:border-white/25"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {secMeta ? (
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${secMeta.badgeClass}`}
                >
                  {secMeta.shortName}
                </span>
              ) : (
                <span className="rounded-full border border-black/10 bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300">
                  {test.mode === 'full-pyq' ? 'Full 100 Qs' : 'All 4 Sections'}
                </span>
              )}
              {test.badge && (
                <span className="rounded-full border border-[#d71921]/25 bg-[#d71921]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#d71921] dark:border-[#ff2d37]/30 dark:text-[#ff2d37]">
                  {test.badge}
                </span>
              )}
            </div>
            {prevResult && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 font-mono-num dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                {prevResult.score}/{prevResult.maxScore} ({prevResult.percentage}%)
              </span>
            )}
          </div>

          <h3 className="mt-3.5 text-base font-bold text-zinc-950 dark:text-white">
            {test.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            {test.subtitle}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3.5 dark:border-white/10">
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-mono-num dark:text-zinc-400">
            <span className="inline-flex items-center gap-1">
              <FileCheck2 className="h-3.5 w-3.5 opacity-70" />
              {test.questionIds.length} Qs
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 opacity-70" />
              {test.durationMinutes}m
            </span>
            <span>{test.questionIds.length * 3}M</span>
          </div>

          <div className="flex items-center gap-2">
            {prevResult && (
              <button
                type="button"
                onClick={() => setScreen({ kind: 'result', result: prevResult })}
                className="rounded-full border border-black/15 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 active:scale-95 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/10"
              >
                Analysis
              </button>
            )}
            <button
              type="button"
              onClick={() => startTest(test)}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 active:scale-95 dark:bg-white dark:text-black"
            >
              {prevResult ? (
                <RotateCcw className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              <span>{prevResult ? 'Retake' : 'Start Test'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#f4f4f6] text-zinc-900 transition-colors duration-300 dark:bg-black dark:text-zinc-100">
      <Navbar
        activeTab={activeTab}
        onNavigate={setActiveTab}
        totalQuestions={BANK_STATS.total}
        completedCount={results.length}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <section className="animate-nothing-rise relative overflow-hidden rounded-[2rem] border border-black/10 bg-white px-6 py-8 sm:px-10 sm:py-10 dark:border-white/10 dark:bg-[#0c0c0e]">
              <div className="nothing-dot-grid pointer-events-none absolute inset-0 text-zinc-950/[0.04] dark:text-white/[0.05]" />
              <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200">
                    <Shield className="h-3.5 w-3.5 text-[#d71921] dark:text-[#ff2d37]" />
                    <span>AFCAT PYQ Question Bank ({BANK_STATS.yearRange})</span>
                  </div>
                  <h1 className="font-nothing mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
                    Train Smarter for AFCAT.
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                    Practice {BANK_STATS.total.toLocaleString()} authentic solved Previous Year
                    Questions across General Awareness, Verbal Ability, Numerical Ability, and
                    Reasoning—with official +3/−1 marking, timed sectional drills, topic mastery
                    tracking, and complete step-by-step solutions.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => startTest(nextRecommendedMini)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#d71921] px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-95 dark:bg-[#ff2d37]"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>Start {nextRecommendedMini.title.split(' — ')[0]} (40 Qs)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        startTest(
                          buildCustomMiniTest(10, attemptedQuestionIds, true, [
                            'english',
                            'gk',
                            'maths',
                            'reasoning',
                          ])
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-zinc-100 px-4 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200 active:scale-95 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                    >
                      <Shuffle className="h-4 w-4" />
                      <span>Generate Fresh Mini AFCAT</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('topics')}
                      className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>Topic Drills</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                  <div className="rounded-2xl border border-black/10 bg-[#f4f4f6] p-4 dark:border-white/10 dark:bg-black">
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">Mini AFCAT Mocks</div>
                    <div className="font-nothing mt-1 text-3xl font-extrabold text-zinc-950 dark:text-white">
                      {MINI_AFCAT_TESTS.length}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-500 font-mono-num">
                      40 Qs • 48 mins
                    </div>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-[#f4f4f6] p-4 dark:border-white/10 dark:bg-black">
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">Sectional Sets</div>
                    <div className="font-nothing mt-1 text-3xl font-extrabold text-zinc-950 dark:text-white">
                      {SECTIONAL_TESTS.length}
                    </div>
                    <div className="mt-0.5 text-[11px] text-emerald-600 font-mono-num dark:text-emerald-400">
                      All 4 sections
                    </div>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-[#f4f4f6] p-4 dark:border-white/10 dark:bg-black">
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">Topics Indexed</div>
                    <div className="font-nothing mt-1 text-3xl font-extrabold text-zinc-950 dark:text-white">
                      {TOPIC_GROUPS.length}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-500 font-mono-num">
                      Study &amp; Sprint
                    </div>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-[#f4f4f6] p-4 dark:border-white/10 dark:bg-black">
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">Your Solved Qs</div>
                    <div className="font-nothing mt-1 text-3xl font-extrabold text-zinc-950 dark:text-white">
                      {attemptedQuestionIds.size}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-500 font-mono-num">
                      {results.length} completed
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
                    Separate Timed Sectional Practice
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Jump straight into a dedicated timed test for any individual AFCAT section
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('sectional')}
                  className="text-xs font-semibold text-[#d71921] hover:underline dark:text-[#ff2d37]"
                >
                  View all {SECTIONAL_TESTS.length} sets →
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {(['english', 'gk', 'maths', 'reasoning'] as SectionId[]).map((secId, idx) => {
                  const meta = SECTION_META[secId];
                  const count = BANK_STATS.bySection[secId];
                  const firstSet = SECTIONAL_TESTS.find((t) => t.section === secId);

                  return (
                    <div
                      key={secId}
                      style={{ animationDelay: `${idx * 45}ms` }}
                      className="animate-nothing-rise flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-5 transition hover:border-black/25 dark:border-white/10 dark:bg-[#0c0c0e] dark:hover:border-white/25"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                          >
                            {meta.shortName}
                          </span>
                          <span className="text-xs font-medium text-zinc-400 font-mono-num">
                            {meta.afcatWeight} Qs
                          </span>
                        </div>
                        <h3 className="mt-3 text-base font-bold text-zinc-950 dark:text-white">
                          {meta.name}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                          {count} PYQs •{' '}
                          {SECTIONAL_TESTS.filter((t) => t.section === secId).length} timed sets
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-2 border-t border-black/10 pt-3 dark:border-white/10">
                        {firstSet && (
                          <button
                            type="button"
                            onClick={() => startTest(firstSet)}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-zinc-950 px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90 active:scale-95 dark:bg-white dark:text-black"
                          >
                            <Zap className="h-3.5 w-3.5 text-[#ff2d37] dark:text-[#d71921]" />
                            <span>Timed Set 1</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setTopicSectionFilter(secId);
                            setActiveTab('topics');
                          }}
                          className="rounded-full border border-black/15 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/10"
                        >
                          Topics
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
                    Mini AFCAT Mock Tests (10 Qs × 4 Sections)
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    40-question balanced drills with zero overlap across all {MINI_AFCAT_TESTS.length}{' '}
                    sets
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('mini')}
                  className="text-xs font-semibold text-[#d71921] hover:underline dark:text-[#ff2d37]"
                >
                  Explore all {MINI_AFCAT_TESTS.length} →
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {MINI_AFCAT_TESTS.slice(0, 6).map((t, i) => renderTestCard(t, i))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'mini' && (
          <div className="space-y-6">
            <section className="animate-nothing-rise rounded-3xl border border-black/10 bg-white p-5 sm:p-6 dark:border-white/10 dark:bg-[#0c0c0e]">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d71921]/25 bg-[#d71921]/10 px-2.5 py-0.5 text-xs font-bold text-[#d71921] dark:text-[#ff2d37]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Custom Mini AFCAT Builder</span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-zinc-950 dark:text-white">
                    Generate an On-Demand Mini AFCAT Test
                  </h2>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    Mix fresh unattempted PYQs from all 4 sections with proportional timing (1.2
                    min/Q).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1 rounded-full border border-black/10 bg-[#f4f4f6] p-1 dark:border-white/10 dark:bg-black">
                    {[5, 10, 12, 15].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setCustomPerSection(n)}
                        className={`rounded-full px-2.5 py-1.5 text-xs font-bold font-mono-num transition ${
                          customPerSection === n
                            ? 'bg-zinc-950 text-white dark:bg-white dark:text-black'
                            : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                        }`}
                      >
                        {n}/sec
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(['english', 'gk', 'maths', 'reasoning'] as SectionId[]).map((sec) => {
                      const active = customSections.includes(sec);
                      return (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => toggleCustomSection(sec)}
                          className={`rounded-full border px-2.5 py-1.5 text-xs font-semibold transition ${
                            active
                              ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-black'
                              : 'border-black/15 text-zinc-500 dark:border-white/15 dark:text-zinc-400'
                          }`}
                        >
                          {SECTION_META[sec].shortName}
                        </button>
                      );
                    })}
                  </div>

                  <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    <input
                      type="checkbox"
                      checked={customFreshOnly}
                      onChange={(e) => setCustomFreshOnly(e.target.checked)}
                      className="rounded border-zinc-400"
                    />
                    <span>Unattempted first</span>
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      startTest(
                        buildCustomMiniTest(
                          customPerSection,
                          attemptedQuestionIds,
                          customFreshOnly,
                          customSections
                        )
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#d71921] px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-110 active:scale-95 dark:bg-[#ff2d37]"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>Launch ({customPerSection * customSections.length} Qs)</span>
                  </button>
                </div>
              </div>
            </section>

            <div>
              <div className="mb-4">
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                  All Mini AFCAT Mocks ({MINI_AFCAT_TESTS.length} Sets)
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  10 English + 10 GK + 10 Maths + 10 Reasoning (40 Qs • 48 Mins • 120 Marks)
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {MINI_AFCAT_TESTS.map((t, i) => renderTestCard(t, i))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sectional' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                  Separate Timed Sectional Tests &amp; Full 100-Q Mocks
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Build speed per section or take a full 2-hour 300-mark simulator
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['all', 'All Tests'],
                    ['english', 'English'],
                    ['gk', 'GK'],
                    ['maths', 'Maths'],
                    ['reasoning', 'Reasoning'],
                    ['full', 'Full 100-Q'],
                  ] as Array<[SectionId | 'all' | 'full', string]>
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSectionalFilter(key)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      sectionalFilter === key
                        ? 'bg-zinc-950 text-white dark:bg-white dark:text-black'
                        : 'border border-black/15 bg-white text-zinc-600 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {(sectionalFilter === 'all' || sectionalFilter === 'full') && (
              <section className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Full-Length 100-Question AFCAT Simulators
                </h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {FULL_PYQ_MOCKS.map((t, i) => renderTestCard(t, i))}
                </div>
              </section>
            )}

            {sectionalFilter !== 'full' && (
              <section className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Sectional Timed Tests
                </h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {SECTIONAL_TESTS.filter(
                    (t) => sectionalFilter === 'all' || t.section === sectionalFilter
                  ).map((t, i) => renderTestCard(t, i))}
                </div>
              </section>
            )}
          </div>
        )}

        {activeTab === 'topics' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                  Topic-Wise Question Bank &amp; Drills
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Study Mode (untimed with instant solutions) or Timed Sprint
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={topicSearch}
                  onChange={(e) => setTopicSearch(e.target.value)}
                  placeholder="Search topics..."
                  className="w-full rounded-full border border-black/15 bg-white py-2 pl-9 pr-3 text-xs text-zinc-900 focus:outline-none dark:border-white/15 dark:bg-[#0c0c0e] dark:text-white"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', `All (${TOPIC_GROUPS.length})`],
                  ['english', 'English'],
                  ['gk', 'GK'],
                  ['maths', 'Maths'],
                  ['reasoning', 'Reasoning'],
                ] as Array<[SectionId | 'all', string]>
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTopicSectionFilter(key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    topicSectionFilter === key
                      ? 'bg-zinc-950 text-white dark:bg-white dark:text-black'
                      : 'border border-black/15 bg-white text-zinc-600 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTopics.map((group, idx) => {
                const meta = SECTION_META[group.section];
                const stats = topicAccuracyMap.get(`${group.section}::${group.topic}`);
                const acc =
                  stats && stats.attempted > 0
                    ? Math.round((stats.correct / stats.attempted) * 100)
                    : null;
                const minY = Math.min(...group.years);
                const maxY = Math.max(...group.years);

                return (
                  <div
                    key={`${group.section}-${group.topic}`}
                    style={{ animationDelay: `${Math.min(idx * 25, 240)}ms` }}
                    className="animate-nothing-rise flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0c0c0e]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                        >
                          {meta.shortName}
                        </span>
                        {acc !== null && (
                          <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-bold text-zinc-700 font-mono-num dark:bg-zinc-900 dark:text-zinc-200">
                            {acc}% ({stats!.correct}/{stats!.attempted})
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-base font-bold text-zinc-950 dark:text-white">
                        {group.topic}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {group.questionIds.length} PYQs •{' '}
                        {minY === maxY ? maxY : `${minY}–${maxY}`}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/10 pt-3.5 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() =>
                          startTest(
                            buildTopicTest(group.section, group.topic, group.questionIds, false)
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/15 px-3 py-2 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/10"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Study ({group.questionIds.length})</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          startTest(
                            buildTopicTest(
                              group.section,
                              group.topic,
                              group.questionIds,
                              true,
                              20
                            )
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-zinc-950 px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-black"
                      >
                        <Flame className="h-3.5 w-3.5 text-[#ff2d37] dark:text-[#d71921]" />
                        <span>Timed ({Math.min(20, group.questionIds.length)} Qs)</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <OverallAnalytics
            results={results}
            bookmarks={bookmarks}
            onOpenResult={(res) => setScreen({ kind: 'result', result: res })}
            onStartTest={startTest}
            onClearHistory={handleClearHistory}
          />
        )}
      </main>
    </div>
  );
}

export default App;
