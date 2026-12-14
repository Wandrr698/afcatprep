import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Flame,
  Layers,
  Play,
  RotateCcw,
  Search,
  Shield,
  Shuffle,
  Sparkles,
  Target,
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

  // Filters for Sectional & Topics
  const [sectionalFilter, setSectionalFilter] = useState<SectionId | 'all' | 'full'>('all');
  const [topicSectionFilter, setTopicSectionFilter] = useState<SectionId | 'all'>('all');
  const [topicSearch, setTopicSearch] = useState('');

  // Custom Mini AFCAT builder state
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
    if (window.confirm('Clear all completed test history and analytics? Your saved bookmarks will be kept.')) {
      setResults([]);
    }
  };

  // Running CBT Exam Screen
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

  // Post-Test Result & Analysis Screen
  if (screen.kind === 'result') {
    return (
      <div className="min-h-screen bg-slate-50">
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
      if (!g.topic.toLowerCase().includes(q) && !SECTION_META[g.section].name.toLowerCase().includes(q)) {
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

  const renderTestCard = (test: TestDefinition) => {
    const prevResult = latestResultByTestId.get(test.id);
    const secMeta = test.section ? SECTION_META[test.section] : null;

    return (
      <div
        key={test.id}
        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-sm"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {secMeta ? (
                <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${secMeta.badgeClass}`}>
                  {secMeta.shortName}
                </span>
              ) : (
                <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                  {test.mode === 'full-pyq' ? 'Full 100 Qs' : 'All 4 Sections'}
                </span>
              )}
              {test.badge && (
                <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700 border border-sky-200">
                  {test.badge}
                </span>
              )}
            </div>
            {prevResult && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200 font-mono-num">
                <CheckCircle2 className="h-3 w-3" />
                {prevResult.score}/{prevResult.maxScore} ({prevResult.percentage}%)
              </span>
            )}
          </div>

          <h3 className="mt-3 text-base font-bold text-slate-900">{test.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">{test.subtitle}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
          <div className="flex items-center gap-3 text-xs text-slate-500 font-mono-num">
            <span className="inline-flex items-center gap-1">
              <FileCheck2 className="h-3.5 w-3.5 text-slate-400" />
              {test.questionIds.length} Qs
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {test.durationMinutes}m
            </span>
            <span>{test.questionIds.length * 3} Marks</span>
          </div>

          <div className="flex items-center gap-2">
            {prevResult && (
              <button
                onClick={() => setScreen({ kind: 'result', result: prevResult })}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Analysis
              </button>
            )}
            <button
              onClick={() => startTest(test)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              {prevResult ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{prevResult ? 'Retake' : 'Start Test'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        activeTab={activeTab}
        onNavigate={setActiveTab}
        totalQuestions={BANK_STATS.total}
        completedCount={results.length}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* ==================== DASHBOARD / OVERVIEW ==================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Hero Banner */}
            <section className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-8 text-white shadow-md sm:px-10 sm:py-10">
              <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
                    <Shield className="h-3.5 w-3.5" />
                    <span>AFCAT PYQ Question Bank ({BANK_STATS.yearRange})</span>
                  </div>
                  <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">
                    Train Smarter for AFCAT with Mini Mocks &amp; Deep Analytics
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    Practice {BANK_STATS.total.toLocaleString()} authentic solved Previous Year Questions across General Awareness, Verbal Ability, Numerical Ability, and Reasoning—with official +3/−1 marking, timed sectional drills, topic mastery tracking, and complete step-by-step solutions.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => startTest(nextRecommendedMini)}
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-sky-400"
                    >
                      <Play className="h-4 w-4 fill-slate-950" />
                      <span>Start {nextRecommendedMini.title.split(' — ')[0]} (40 Qs)</span>
                    </button>

                    <button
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
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                    >
                      <Shuffle className="h-4 w-4 text-sky-400" />
                      <span>Generate Fresh Mini AFCAT</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('topics')}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>Topic Drills</span>
                    </button>
                  </div>
                </div>

                {/* Quick Telemetry Box */}
                <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 lg:col-span-5">
                  <div className="rounded-xl bg-slate-900/90 p-3.5 border border-slate-800">
                    <div className="text-xs text-slate-400">Mini AFCAT Mocks</div>
                    <div className="mt-1 text-2xl font-extrabold text-white font-mono-num">
                      {MINI_AFCAT_TESTS.length}
                    </div>
                    <div className="mt-0.5 text-[11px] text-sky-400">40 Qs • 48 mins each</div>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 p-3.5 border border-slate-800">
                    <div className="text-xs text-slate-400">Sectional Timed Sets</div>
                    <div className="mt-1 text-2xl font-extrabold text-white font-mono-num">
                      {SECTIONAL_TESTS.length}
                    </div>
                    <div className="mt-0.5 text-[11px] text-emerald-400">All 4 sections covered</div>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 p-3.5 border border-slate-800">
                    <div className="text-xs text-slate-400">Topics Indexed</div>
                    <div className="mt-1 text-2xl font-extrabold text-white font-mono-num">
                      {TOPIC_GROUPS.length}
                    </div>
                    <div className="mt-0.5 text-[11px] text-amber-400">Study &amp; Sprint modes</div>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 p-3.5 border border-slate-800">
                    <div className="text-xs text-slate-400">Your Solved Qs</div>
                    <div className="mt-1 text-2xl font-extrabold text-white font-mono-num">
                      {attemptedQuestionIds.size}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {results.length} tests completed
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 4 Section Quick Launch */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Separate Timed Sectional Practice
                  </h2>
                  <p className="text-xs text-slate-500">
                    Jump straight into a dedicated timed test for any individual AFCAT section
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('sectional')}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900"
                >
                  View all {SECTIONAL_TESTS.length} sectional sets →
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {(['english', 'gk', 'maths', 'reasoning'] as SectionId[]).map((secId) => {
                  const meta = SECTION_META[secId];
                  const count = BANK_STATS.bySection[secId];
                  const firstSet = SECTIONAL_TESTS.find((t) => t.section === secId);

                  return (
                    <div
                      key={secId}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${meta.badgeClass}`}>
                            {meta.shortName}
                          </span>
                          <span className="text-xs font-medium text-slate-400">
                            {meta.afcatWeight} Qs in Exam
                          </span>
                        </div>
                        <h3 className="mt-3 text-base font-bold text-slate-900">{meta.name}</h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {count} solved PYQs • {SECTIONAL_TESTS.filter((t) => t.section === secId).length} timed sets
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-2 pt-3 border-t border-slate-100">
                        {firstSet && (
                          <button
                            onClick={() => startTest(firstSet)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                          >
                            <Zap className="h-3.5 w-3.5 text-sky-400" />
                            <span>Timed Set 1</span>
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setTopicSectionFilter(secId);
                            setActiveTab('topics');
                          }}
                          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Topics
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Featured Mini AFCATs */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Mini AFCAT Mock Tests (10 Qs × 4 Sections)
                  </h2>
                  <p className="text-xs text-slate-500">
                    40-question balanced drills (10 English, 10 GK, 10 Maths, 10 Reasoning) with zero overlap across all {MINI_AFCAT_TESTS.length} sets
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('mini')}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900"
                >
                  Explore all {MINI_AFCAT_TESTS.length} Mini AFCATs →
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {MINI_AFCAT_TESTS.slice(0, 6).map(renderTestCard)}
              </div>
            </section>
          </div>
        )}

        {/* ==================== MINI AFCATs TAB ==================== */}
        {activeTab === 'mini' && (
          <div className="space-y-6">
            {/* Custom Mini AFCAT Generator */}
            <section className="rounded-2xl border border-sky-200 bg-gradient-to-br from-white to-sky-50/50 p-5 shadow-xs sm:p-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Custom Mini AFCAT Builder</span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">
                    Generate an On-Demand Mini AFCAT Test
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Mix fresh unattempted PYQs from all 4 sections with proportional AFCAT timing (1.2 min/question).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
                    {[5, 10, 12, 15].map((n) => (
                      <button
                        key={n}
                        onClick={() => setCustomPerSection(n)}
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-bold font-mono-num transition ${
                          customPerSection === n
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-600 hover:bg-slate-100'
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
                          onClick={() => toggleCustomSection(sec)}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                            active
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-slate-200 bg-white text-slate-500'
                          }`}
                        >
                          {SECTION_META[sec].shortName}
                        </button>
                      );
                    })}
                  </div>

                  <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={customFreshOnly}
                      onChange={(e) => setCustomFreshOnly(e.target.checked)}
                      className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                    <span>Prioritize unattempted</span>
                  </label>

                  <button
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
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-slate-800"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-sky-400" />
                    <span>
                      Launch ({customPerSection * customSections.length} Qs)
                    </span>
                  </button>
                </div>
              </div>
            </section>

            {/* All 23 Curated Mini AFCATs */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    All Mini AFCAT Mocks ({MINI_AFCAT_TESTS.length} Sets)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Each set contains 10 English + 10 GK + 10 Maths + 10 Reasoning (40 Qs • 48 Mins • 120 Marks)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {MINI_AFCAT_TESTS.map(renderTestCard)}
              </div>
            </div>
          </div>
        )}

        {/* ==================== SECTIONAL & FULL PYQ TAB ==================== */}
        {activeTab === 'sectional' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Separate Timed Sectional Tests &amp; Full 100-Q Mocks
                </h2>
                <p className="text-xs text-slate-500">
                  Build speed and accuracy in one section at a time, or take a full 2-hour 300-mark AFCAT simulator
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['all', 'All Tests'],
                    ['english', 'English'],
                    ['gk', 'General Awareness'],
                    ['maths', 'Numerical Ability'],
                    ['reasoning', 'Reasoning'],
                    ['full', 'Full 100-Q Mocks'],
                  ] as Array<[SectionId | 'all' | 'full', string]>
                ).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setSectionalFilter(key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      sectionalFilter === key
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {(sectionalFilter === 'all' || sectionalFilter === 'full') && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Full-Length 100-Question AFCAT Simulators (120 Mins • 300 Marks)
                </h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {FULL_PYQ_MOCKS.map(renderTestCard)}
                </div>
              </section>
            )}

            {sectionalFilter !== 'full' && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Sectional Timed Tests
                </h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {SECTIONAL_TESTS.filter(
                    (t) => sectionalFilter === 'all' || t.section === sectionalFilter
                  ).map(renderTestCard)}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ==================== TOPIC PRACTICE TAB ==================== */}
        {activeTab === 'topics' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Topic-Wise Question Bank &amp; Drills
                </h2>
                <p className="text-xs text-slate-500">
                  Choose Study Mode (untimed with instant step-by-step solutions) or Timed Sprint for any AFCAT topic
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={topicSearch}
                  onChange={(e) => setTopicSearch(e.target.value)}
                  placeholder="Search topics (e.g. Probability, Defence)..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', `All Topics (${TOPIC_GROUPS.length})`],
                  ['english', 'English'],
                  ['gk', 'General Awareness'],
                  ['maths', 'Numerical Ability'],
                  ['reasoning', 'Reasoning'],
                ] as Array<[SectionId | 'all', string]>
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setTopicSectionFilter(key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    topicSectionFilter === key
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTopics.map((group) => {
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
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}>
                          {meta.shortName}
                        </span>
                        {acc !== null && (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 font-mono-num">
                            {acc}% Acc ({stats!.correct}/{stats!.attempted})
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-base font-bold text-slate-900">{group.topic}</h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {group.questionIds.length} solved PYQs • Years {minY === maxY ? maxY : `${minY}–${maxY}`}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3.5">
                      <button
                        onClick={() =>
                          startTest(
                            buildTopicTest(
                              group.section,
                              group.topic,
                              group.questionIds,
                              false
                            )
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-sky-600" />
                        <span>Study ({Math.min(group.questionIds.length, group.questionIds.length)})</span>
                      </button>

                      <button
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
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        <Flame className="h-3.5 w-3.5 text-amber-400" />
                        <span>Timed ({Math.min(20, group.questionIds.length)} Qs)</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== ANALYTICS TAB ==================== */}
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
