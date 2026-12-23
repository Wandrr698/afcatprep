import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  Filter,
  Flame,
  MinusCircle,
  RotateCcw,
  Search,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { QUESTION_BY_ID } from '../data/questionBank';
import { Question, SectionId, TestDefinition, TestResult } from '../types';
import { formatDuration, SECTION_META } from '../utils/analytics';

interface ResultAnalysisProps {
  result: TestResult;
  bookmarks: Set<string>;
  onToggleBookmark: (questionId: string) => void;
  onBack: () => void;
  onRetryWrong?: (test: TestDefinition, questions: Question[]) => void;
}

type FilterStatus = 'all' | 'wrong' | 'correct' | 'skipped' | 'marked' | 'bookmarked';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export const ResultAnalysis: React.FC<ResultAnalysisProps> = ({
  result,
  bookmarks,
  onToggleBookmark,
  onBack,
  onRetryWrong,
}) => {
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [sectionFilter, setSectionFilter] = useState<SectionId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const questions = useMemo(
    () => result.questionIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean),
    [result.questionIds]
  );

  const pacing = useMemo(() => {
    let fastCorrect = 0;
    let slowCorrect = 0;
    let rushedWrong = 0;
    let drainWrong = 0;
    for (const q of questions) {
      const att = result.attempts[q.id];
      if (!att || att.selectedOption === null) continue;
      const t = att.timeSpentSeconds;
      if (att.selectedOption === q.correctIndex) {
        if (t <= 45) fastCorrect++;
        else slowCorrect++;
      } else {
        if (t <= 30) rushedWrong++;
        else drainWrong++;
      }
    }
    return { fastCorrect, slowCorrect, rushedWrong, drainWrong };
  }, [questions, result.attempts]);

  const wrongQuestions = useMemo(
    () =>
      questions.filter((q) => {
        const att = result.attempts[q.id];
        return att && att.selectedOption !== null && att.selectedOption !== q.correctIndex;
      }),
    [questions, result.attempts]
  );

  const filteredQuestions = useMemo(() => {
    const sq = searchQuery.trim().toLowerCase();
    return questions.filter((q) => {
      if (sectionFilter !== 'all' && q.section !== sectionFilter) return false;
      const att = result.attempts[q.id];
      const sel = att?.selectedOption ?? null;
      const isCorr = sel === q.correctIndex;
      const isWrong = sel !== null && sel !== q.correctIndex;
      const isSkip = sel === null;

      if (statusFilter === 'correct' && !isCorr) return false;
      if (statusFilter === 'wrong' && !isWrong) return false;
      if (statusFilter === 'skipped' && !isSkip) return false;
      if (statusFilter === 'marked' && !att?.markedForReview) return false;
      if (statusFilter === 'bookmarked' && !bookmarks.has(q.id)) return false;

      if (sq) {
        const hay = `${q.question} ${q.topic} ${q.paper} ${q.solution}`.toLowerCase();
        if (!hay.includes(sq)) return false;
      }
      return true;
    });
  }, [questions, sectionFilter, statusFilter, searchQuery, result.attempts, bookmarks]);

  const strongTopics = result.topicBreakdown.filter((t) => t.attempted > 0 && t.accuracy >= 75);
  const weakTopics = result.topicBreakdown.filter((t) => t.attempted > 0 && t.accuracy < 55);

  const avgTimePerQ =
    result.totalQuestions > 0 ? Math.round(result.totalTimeSeconds / result.totalQuestions) : 0;

  const benchmarkStatus =
    result.percentage >= 55
      ? {
          label: 'Above AFCAT Benchmark (~52%)',
          tone: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
        }
      : result.percentage >= 42
        ? {
            label: 'Borderline Cutoff (42%–54%)',
            tone: 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300',
          }
        : {
            label: 'Below Cutoff (<42% — Focus Accuracy)',
            tone: 'border-[#d71921]/30 bg-[#d71921]/10 text-[#d71921] dark:border-[#ff2d37]/30 dark:text-[#ff2d37]',
          };

  const handleReattemptWrong = () => {
    if (!onRetryWrong || wrongQuestions.length === 0) return;
    const sections = Array.from(new Set(wrongQuestions.map((q) => q.section)));
    const retryTest: TestDefinition = {
      id: `retry_wrong_${Date.now()}`,
      title: `Incorrect Qs Drill — ${result.testTitle}`,
      subtitle: `${wrongQuestions.length} missed questions • Untimed revision`,
      mode: 'topic-practice',
      durationMinutes: 0,
      questionIds: wrongQuestions.map((q) => q.id),
      sectionsIncluded: sections,
    };
    onRetryWrong(retryTest, wrongQuestions);
  };

  return (
    <div className="animate-nothing-rise mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100 active:scale-95 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-200 dark:hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
          <div>
            <h1 className="font-nothing text-xl font-extrabold text-zinc-950 sm:text-2xl dark:text-white">
              {result.testTitle}
            </h1>
            <p className="text-xs text-zinc-500 font-mono-num dark:text-zinc-400">
              {new Date(result.completedAt).toLocaleString()} • {result.totalQuestions} Qs
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${benchmarkStatus.tone}`}>
            {benchmarkStatus.label}
          </span>
          {onRetryWrong && wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={handleReattemptWrong}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold text-white transition hover:opacity-90 active:scale-95 dark:bg-white dark:text-black"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Drill {wrongQuestions.length} Wrong</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0c0c0e]">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>Net Score</span>
            <Award className="h-4 w-4 text-[#d71921] dark:text-[#ff2d37]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-nothing text-3xl font-extrabold text-zinc-950 dark:text-white">
              {result.score}
            </span>
            <span className="text-sm font-semibold text-zinc-400 font-mono-num">
              / {result.maxScore}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-zinc-500 font-mono-num">
            +{result.correct * 3} / −{result.wrong} ({result.percentage}%)
          </p>
        </div>

        <div className="rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0c0c0e]">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>Accuracy</span>
            <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="font-nothing mt-2 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {result.accuracy}%
          </div>
          <p className="mt-1 text-[11px] text-zinc-500 font-mono-num">
            {result.correct}/{result.attempted} attempted
          </p>
        </div>

        <div className="rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0c0c0e]">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>Breakdown</span>
            <TrendingUp className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm font-bold font-mono-num">
            <span className="text-emerald-600 dark:text-emerald-400">{result.correct}✓</span>
            <span className="text-[#d71921] dark:text-[#ff2d37]">{result.wrong}✗</span>
            <span className="text-zinc-400">{result.skipped}–</span>
          </div>
          <p className="mt-2 text-[11px] text-zinc-500 font-mono-num">
            Attempt: {Math.round((result.attempted / result.totalQuestions) * 100)}%
          </p>
        </div>

        <div className="rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0c0c0e]">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>Time Taken</span>
            <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="font-nothing mt-2 text-2xl font-extrabold text-zinc-950 dark:text-white">
            {formatDuration(result.totalTimeSeconds)}
          </div>
          <p className="mt-1 text-[11px] text-zinc-500 font-mono-num">
            Avg {avgTimePerQ}s / Q
          </p>
        </div>

        <div className="col-span-2 rounded-3xl border border-black/10 bg-white p-4 sm:col-span-1 dark:border-white/10 dark:bg-[#0c0c0e]">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>Pacing</span>
            <Flame className="h-4 w-4 text-[#d71921] dark:text-[#ff2d37]" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
            <div className="rounded-lg bg-emerald-500/10 px-2 py-1 text-emerald-700 font-mono-num dark:text-emerald-300">
              Fast ✓: {pacing.fastCorrect}
            </div>
            <div className="rounded-lg bg-[#d71921]/10 px-2 py-1 text-[#d71921] font-mono-num dark:text-[#ff2d37]">
              Rush ✗: {pacing.rushedWrong}
            </div>
          </div>
          <p className="mt-1.5 text-[11px] text-zinc-500 font-mono-num">
            Slow ✗: {pacing.drainWrong}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0c0c0e] lg:col-span-7">
          <h2 className="text-base font-bold text-zinc-950 dark:text-white">
            Section-Wise Score &amp; Accuracy
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            +3 / −1 scoring, accuracy, and time spent per section
          </p>

          <div className="mt-4 space-y-3.5">
            {result.sectionBreakdown.map((sec) => {
              const meta = SECTION_META[sec.section];
              const scorePct =
                sec.maxScore > 0 ? Math.max(0, Math.round((sec.score / sec.maxScore) * 100)) : 0;
              return (
                <div
                  key={sec.section}
                  className="rounded-2xl border border-black/10 bg-[#f4f4f6] p-3.5 dark:border-white/10 dark:bg-black"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                      >
                        {meta.shortName}
                      </span>
                      <span className="text-xs text-zinc-500 font-mono-num dark:text-zinc-400">
                        {sec.correct}✓ / {sec.wrong}✗ / {sec.skipped}– ({sec.total} Qs)
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-semibold font-mono-num">
                      <span className="text-zinc-900 dark:text-white">
                        {sec.score}/{sec.maxScore}
                      </span>
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {sec.accuracy}%
                      </span>
                      <span className="text-zinc-500">
                        {formatDuration(sec.timeSpentSeconds)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-900">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${meta.barColor}`}
                      style={{ width: `${scorePct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0c0c0e] lg:col-span-5">
          <h2 className="text-base font-bold text-zinc-950 dark:text-white">
            Topic-Wise Diagnosis
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            High-scoring strengths and revision priorities
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Strong (≥75%)
              </h3>
              {strongTopics.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {strongTopics.map((t) => (
                    <span
                      key={`${t.section}-${t.topic}`}
                      className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-300"
                    >
                      {t.topic} ({t.correct}/{t.attempted})
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-1 text-xs text-zinc-400">
                  No topic reached ≥75% accuracy in this test.
                </p>
              )}
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#d71921] dark:text-[#ff2d37]">
                Focus (&lt;55%)
              </h3>
              {weakTopics.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {weakTopics.map((t) => (
                    <span
                      key={`${t.section}-${t.topic}`}
                      className="rounded-full border border-[#d71921]/30 bg-[#d71921]/10 px-2.5 py-1 text-xs font-medium text-[#d71921] dark:border-[#ff2d37]/30 dark:text-[#ff2d37]"
                    >
                      {t.topic} ({t.correct}/{t.attempted})
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-1 text-xs text-zinc-400">
                  No attempted topics below 55%.
                </p>
              )}
            </div>

            <div className="max-h-48 overflow-y-auto border-t border-black/10 pt-3 dark:border-white/10">
              <table className="w-full text-left text-xs">
                <thead className="text-zinc-400">
                  <tr>
                    <th className="pb-1.5 font-medium">Topic</th>
                    <th className="pb-1.5 text-right font-medium">C/W/T</th>
                    <th className="pb-1.5 text-right font-medium">Acc</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 dark:divide-white/10">
                  {result.topicBreakdown.map((t) => (
                    <tr key={`${t.section}-${t.topic}`}>
                      <td className="py-1.5 pr-2 font-medium text-zinc-800 dark:text-zinc-200">
                        <span>{t.topic}</span>
                        <span className="ml-1.5 text-[10px] text-zinc-400">
                          ({SECTION_META[t.section].shortName})
                        </span>
                      </td>
                      <td className="py-1.5 text-right font-mono-num text-zinc-500">
                        {t.correct}/{t.wrong}/{t.total}
                      </td>
                      <td className="py-1.5 text-right font-semibold font-mono-num text-zinc-900 dark:text-white">
                        {t.attempted > 0 ? `${t.accuracy}%` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0c0c0e]">
        <div className="flex flex-col gap-4 border-b border-black/10 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
          <div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
              Detailed Solutions ({filteredQuestions.length})
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Inspect every question, your selection, and the step-by-step explanation
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search question or topic..."
              className="w-full rounded-full border border-black/15 bg-[#f4f4f6] py-2 pl-9 pr-3 text-xs text-zinc-900 focus:outline-none dark:border-white/15 dark:bg-black dark:text-white"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', `All (${questions.length})`],
                ['wrong', `Wrong (${result.wrong})`],
                ['correct', `Correct (${result.correct})`],
                ['skipped', `Skipped (${result.skipped})`],
                ['marked', 'Marked'],
                ['bookmarked', 'Saved'],
              ] as Array<[FilterStatus, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setStatusFilter(key)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === key
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-black'
                    : 'border border-black/10 bg-[#f4f4f6] text-zinc-600 hover:bg-zinc-200 dark:border-white/10 dark:bg-black dark:text-zinc-300 dark:hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {result.sectionBreakdown.length > 1 && (
            <div className="flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-zinc-400" />
              <select
                value={sectionFilter}
                onChange={(e) => setSectionFilter(e.target.value as SectionId | 'all')}
                className="rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 focus:outline-none dark:border-white/15 dark:bg-black dark:text-zinc-200"
              >
                <option value="all">All Sections</option>
                {result.sectionBreakdown.map((s) => (
                  <option key={s.section} value={s.section}>
                    {SECTION_META[s.section].shortName}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {filteredQuestions.length === 0 && (
            <div className="rounded-2xl border border-dashed border-black/15 py-10 text-center text-sm text-zinc-500 dark:border-white/15">
              No questions match the selected filters.
            </div>
          )}

          {filteredQuestions.map((q) => {
            const globalIdx = questions.indexOf(q);
            const att = result.attempts[q.id];
            const sel = att?.selectedOption ?? null;
            const isCorrect = sel === q.correctIndex;
            const isWrong = sel !== null && sel !== q.correctIndex;
            const secMeta = SECTION_META[q.section];
            const isBookmarked = bookmarks.has(q.id);

            return (
              <div
                key={q.id}
                className={`rounded-3xl border p-5 transition ${
                  isCorrect
                    ? 'border-emerald-500/30 bg-emerald-500/[0.04]'
                    : isWrong
                      ? 'border-[#d71921]/30 bg-[#d71921]/[0.04] dark:border-[#ff2d37]/30'
                      : 'border-black/10 bg-[#f4f4f6]/60 dark:border-white/10 dark:bg-black/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-zinc-950 px-2.5 py-0.5 text-xs font-bold text-white font-mono-num dark:bg-white dark:text-black">
                      Q.{globalIdx + 1}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${secMeta.badgeClass}`}
                    >
                      {secMeta.shortName}
                    </span>
                    <span className="rounded-full border border-black/10 bg-white px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-[#0c0c0e] dark:text-zinc-300">
                      {q.topic}
                    </span>
                    <span className="rounded-full border border-black/10 px-2.5 py-0.5 text-[11px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                      {q.paper}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-500 font-mono-num">
                      {formatDuration(att?.timeSpentSeconds ?? 0)}
                    </span>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" /> +3
                      </span>
                    ) : isWrong ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#d71921]/15 px-2.5 py-0.5 text-xs font-semibold text-[#d71921] dark:text-[#ff2d37]">
                        <XCircle className="h-3.5 w-3.5" /> −1
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-zinc-200/70 px-2.5 py-0.5 text-xs font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                        <MinusCircle className="h-3.5 w-3.5" /> Skip
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      className="rounded-full border border-black/15 bg-white p-1.5 text-zinc-500 hover:bg-zinc-100 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-300 dark:hover:bg-white/10"
                      title="Bookmark question"
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${
                          isBookmarked ? 'fill-amber-400 text-amber-500' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {q.passage && (
                  <div className="mt-3 max-h-40 overflow-y-auto rounded-2xl border border-black/10 bg-white p-3 text-xs leading-relaxed text-zinc-600 dark:border-white/10 dark:bg-[#0c0c0e] dark:text-zinc-300">
                    {q.passage}
                  </div>
                )}

                {q.svgDiagram && (
                  <div
                    className="mt-3 rounded-2xl border border-black/10 bg-white p-3 dark:border-white/10 dark:bg-[#0c0c0e]"
                    dangerouslySetInnerHTML={{ __html: q.svgDiagram }}
                  />
                )}

                <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-950 sm:text-[15px] dark:text-white">
                  {q.question}
                </p>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const isAns = oIdx === q.correctIndex;
                    const isUserPick = oIdx === sel;
                    let cls =
                      'border-black/10 bg-white text-zinc-700 dark:border-white/10 dark:bg-[#0c0c0e] dark:text-zinc-300';
                    if (isAns) {
                      cls =
                        'border-emerald-500 bg-emerald-500/15 text-emerald-950 font-semibold dark:text-emerald-200';
                    } else if (isUserPick && !isAns) {
                      cls =
                        'border-[#d71921] bg-[#d71921]/15 text-zinc-950 dark:border-[#ff2d37] dark:text-white';
                    }

                    return (
                      <div
                        key={oIdx}
                        className={`flex items-start gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs sm:text-sm ${cls}`}
                      >
                        <span className="font-bold font-mono-num">{OPTION_LABELS[oIdx]}.</span>
                        <span className="flex-1">{opt}</span>
                        {isAns && (
                          <span className="shrink-0 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                            Correct
                          </span>
                        )}
                        {isUserPick && !isAns && (
                          <span className="shrink-0 text-[11px] font-bold text-[#d71921] dark:text-[#ff2d37]">
                            Your Pick
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-2xl border border-black/10 bg-white p-3.5 text-xs leading-relaxed text-zinc-700 sm:text-sm dark:border-white/10 dark:bg-[#0c0c0e] dark:text-zinc-300">
                  <span className="font-bold text-zinc-950 dark:text-white">Solution: </span>
                  {q.solution}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
