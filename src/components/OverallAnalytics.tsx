import React, { useMemo } from 'react';
import {
  Award,
  BarChart3,
  Bookmark,
  CheckCircle2,
  Clock,
  ExternalLink,
  Target,
  Trash2,
} from 'lucide-react';
import { QUESTION_BY_ID } from '../data/questionBank';
import { Question, SectionId, TestDefinition, TestResult } from '../types';
import { formatDuration, SECTION_META } from '../utils/analytics';

interface OverallAnalyticsProps {
  results: TestResult[];
  bookmarks: Set<string>;
  onOpenResult: (result: TestResult) => void;
  onStartTest: (test: TestDefinition, questions: Question[]) => void;
  onClearHistory: () => void;
}

export const OverallAnalytics: React.FC<OverallAnalyticsProps> = ({
  results,
  bookmarks,
  onOpenResult,
  onStartTest,
  onClearHistory,
}) => {
  const aggregate = useMemo(() => {
    let totalQs = 0;
    let totalAttempted = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalTime = 0;

    const bySection: Record<
      SectionId,
      { attempted: number; correct: number; wrong: number; total: number; time: number }
    > = {
      english: { attempted: 0, correct: 0, wrong: 0, total: 0, time: 0 },
      gk: { attempted: 0, correct: 0, wrong: 0, total: 0, time: 0 },
      maths: { attempted: 0, correct: 0, wrong: 0, total: 0, time: 0 },
      reasoning: { attempted: 0, correct: 0, wrong: 0, total: 0, time: 0 },
    };

    const byTopic = new Map<
      string,
      {
        section: SectionId;
        topic: string;
        attempted: number;
        correct: number;
        wrong: number;
        total: number;
      }
    >();

    for (const r of results) {
      totalQs += r.totalQuestions;
      totalAttempted += r.attempted;
      totalCorrect += r.correct;
      totalWrong += r.wrong;
      totalTime += r.totalTimeSeconds;

      for (const s of r.sectionBreakdown) {
        const target = bySection[s.section];
        target.attempted += s.attempted;
        target.correct += s.correct;
        target.wrong += s.wrong;
        target.total += s.total;
        target.time += s.timeSpentSeconds;
      }

      for (const t of r.topicBreakdown) {
        const key = `${t.section}::${t.topic}`;
        if (!byTopic.has(key)) {
          byTopic.set(key, {
            section: t.section,
            topic: t.topic,
            attempted: 0,
            correct: 0,
            wrong: 0,
            total: 0,
          });
        }
        const curr = byTopic.get(key)!;
        curr.attempted += t.attempted;
        curr.correct += t.correct;
        curr.wrong += t.wrong;
        curr.total += t.total;
      }
    }

    const overallAccuracy =
      totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

    const topicStats = Array.from(byTopic.values())
      .filter((t) => t.attempted > 0)
      .map((t) => ({
        ...t,
        accuracy: Math.round((t.correct / t.attempted) * 100),
      }))
      .sort((a, b) => a.accuracy - b.accuracy || b.attempted - a.attempted);

    return {
      totalQs,
      totalAttempted,
      totalCorrect,
      totalWrong,
      totalTime,
      overallAccuracy,
      bySection,
      topicStats,
    };
  }, [results]);

  const bookmarkedQuestions = useMemo(
    () => Array.from(bookmarks).map((id) => QUESTION_BY_ID[id]).filter(Boolean),
    [bookmarks]
  );

  const launchBookmarkedDrill = () => {
    if (bookmarkedQuestions.length === 0) return;
    const sections = Array.from(new Set(bookmarkedQuestions.map((q) => q.section)));
    onStartTest(
      {
        id: `bookmarks_${Date.now()}`,
        title: `Saved Questions Revision (${bookmarkedQuestions.length} Qs)`,
        subtitle: 'Untimed practice of all your bookmarked PYQs',
        mode: 'topic-practice',
        durationMinutes: 0,
        questionIds: bookmarkedQuestions.map((q) => q.id),
        sectionsIncluded: sections,
      },
      bookmarkedQuestions
    );
  };

  const recentTrend = results.slice(0, 12).reverse();

  return (
    <div className="animate-nothing-rise space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-nothing text-2xl font-extrabold text-zinc-950 dark:text-white">
            Analytics &amp; History
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Cumulative accuracy, section balance, weak-topic diagnostics, and saved questions
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {bookmarkedQuestions.length > 0 && (
            <button
              type="button"
              onClick={launchBookmarkedDrill}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-500/20 active:scale-95 dark:text-amber-300"
            >
              <Bookmark className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              <span>Practice {bookmarkedQuestions.length} Saved Qs</span>
            </button>
          )}
          {results.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:border-[#d71921]/40 hover:bg-[#d71921]/10 hover:text-[#d71921] active:scale-95 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-300 dark:hover:border-[#ff2d37]/40 dark:hover:text-[#ff2d37]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset Stats</span>
            </button>
          )}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-black/20 bg-white p-12 text-center dark:border-white/20 dark:bg-[#0c0c0e]">
          <BarChart3 className="mx-auto h-10 w-10 text-zinc-400 dark:text-zinc-600" />
          <h3 className="mt-3 text-base font-bold text-zinc-950 dark:text-white">
            No Completed Tests Yet
          </h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
            Attempt a Mini AFCAT mock, Sectional Timed Test, or Topic Sprint to unlock section-wise
            accuracy charts, weak-area detection, and full score history.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0c0c0e]">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span>Tests Done</span>
                <Award className="h-4 w-4 text-[#d71921] dark:text-[#ff2d37]" />
              </div>
              <div className="font-nothing mt-2 text-3xl font-extrabold text-zinc-950 dark:text-white">
                {results.length}
              </div>
              <p className="mt-1 text-[11px] text-zinc-500 font-mono-num">
                {aggregate.totalQs} Qs faced
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0c0c0e]">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span>Accuracy</span>
                <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="font-nothing mt-2 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {aggregate.overallAccuracy}%
              </div>
              <p className="mt-1 text-[11px] text-zinc-500 font-mono-num">
                {aggregate.totalCorrect}✓ / {aggregate.totalWrong}✗
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0c0c0e]">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span>Avg Score %</span>
                <CheckCircle2 className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
              </div>
              <div className="font-nothing mt-2 text-3xl font-extrabold text-zinc-950 dark:text-white">
                {Math.round(
                  results.reduce((acc, r) => acc + r.percentage, 0) / results.length
                )}
                %
              </div>
              <p className="mt-1 text-[11px] text-zinc-500 font-mono-num">Target: ~52%</p>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0c0c0e]">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span>Practice Time</span>
                <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="font-nothing mt-2 text-2xl font-extrabold text-zinc-950 dark:text-white">
                {formatDuration(aggregate.totalTime)}
              </div>
              <p className="mt-1 text-[11px] text-zinc-500 font-mono-num">
                {bookmarkedQuestions.length} saved
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0c0c0e] lg:col-span-6">
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Recent Score % Trend
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Last {recentTrend.length} tests (dashed line = 52% AFCAT target)
              </p>

              <div className="relative mt-5 flex h-44 items-end gap-2 border-b border-black/15 pb-6 pt-4 dark:border-white/15">
                <div
                  className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-[#d71921]/75 dark:border-[#ff2d37]/75"
                  style={{ bottom: 'calc(24px + (100% - 40px) * 0.52)' }}
                >
                  <span className="absolute -top-4 right-0 text-[10px] font-semibold text-[#d71921] font-mono-num dark:text-[#ff2d37]">
                    52% Target
                  </span>
                </div>

                {recentTrend.map((r, i) => {
                  const pct = Math.max(4, Math.min(100, r.percentage));
                  const barTone =
                    r.percentage >= 55
                      ? 'bg-emerald-500'
                      : r.percentage >= 42
                        ? 'bg-zinc-900 dark:bg-white'
                        : 'bg-[#d71921] dark:bg-[#ff2d37]';
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onOpenResult(r)}
                      title={`${r.testTitle}: ${r.score}/${r.maxScore} (${r.percentage}%)`}
                      className="group relative flex h-full flex-1 flex-col items-center justify-end"
                    >
                      <span className="mb-1 text-[10px] font-bold text-zinc-600 font-mono-num dark:text-zinc-300">
                        {Math.round(r.percentage)}%
                      </span>
                      <div
                        className={`w-full max-w-[34px] rounded-t-lg transition-all duration-300 group-hover:opacity-80 ${barTone}`}
                        style={{ height: `${pct * 0.72}%` }}
                      />
                      <span className="absolute -bottom-5 text-[10px] text-zinc-400 font-mono-num">
                        #{i + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0c0c0e] lg:col-span-6">
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Cumulative Section Accuracy
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Performance across all 4 AFCAT exam pillars
              </p>

              <div className="mt-4 space-y-3.5">
                {(['english', 'gk', 'maths', 'reasoning'] as SectionId[]).map((secId) => {
                  const meta = SECTION_META[secId];
                  const data = aggregate.bySection[secId];
                  const acc =
                    data.attempted > 0 ? Math.round((data.correct / data.attempted) * 100) : 0;

                  return (
                    <div key={secId} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                          {meta.name}
                        </span>
                        <span className="text-zinc-500 font-mono-num dark:text-zinc-400">
                          {data.attempted > 0
                            ? `${acc}% (${data.correct}/${data.attempted} • ${formatDuration(data.time)})`
                            : 'Not attempted'}
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-900">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${meta.barColor}`}
                          style={{ width: `${acc}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {aggregate.topicStats.length > 0 && (
            <div className="rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0c0c0e]">
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Topic Accuracy Ranking (Lowest to Highest)
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Prioritize revising the top rows with lower accuracy
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {aggregate.topicStats.slice(0, 12).map((t) => {
                  const meta = SECTION_META[t.section];
                  const tone =
                    t.accuracy >= 75
                      ? 'border-emerald-500/30 bg-emerald-500/10'
                      : t.accuracy >= 50
                        ? 'border-amber-500/30 bg-amber-500/10'
                        : 'border-[#d71921]/30 bg-[#d71921]/10 dark:border-[#ff2d37]/30 dark:bg-[#ff2d37]/10';
                  return (
                    <div
                      key={`${t.section}-${t.topic}`}
                      className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 ${tone}`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="truncate text-xs font-bold text-zinc-900 dark:text-white">
                          {t.topic}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {meta.shortName} • {t.correct}/{t.attempted} right
                        </div>
                      </div>
                      <span className="text-sm font-extrabold text-zinc-950 font-mono-num dark:text-white">
                        {t.accuracy}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0c0c0e]">
            <h3 className="text-base font-bold text-zinc-950 dark:text-white">
              Completed Test History
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Click any test to reopen its complete scorecard and step-by-step solutions
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-black/10 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                    <th className="pb-2.5 font-semibold">Test Name</th>
                    <th className="pb-2.5 font-semibold">Date</th>
                    <th className="pb-2.5 text-right font-semibold">Score</th>
                    <th className="pb-2.5 text-right font-semibold">Accuracy</th>
                    <th className="pb-2.5 text-right font-semibold">Time</th>
                    <th className="pb-2.5 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 dark:divide-white/10">
                  {results.map((r) => (
                    <tr
                      key={r.id}
                      className="transition hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                    >
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-zinc-950 dark:text-white">
                          {r.testTitle}
                        </div>
                        <div className="text-[11px] text-zinc-500 font-mono-num dark:text-zinc-400">
                          {r.correct}✓ • {r.wrong}✗ • {r.skipped} skipped
                        </div>
                      </td>
                      <td className="py-3 pr-3 text-xs text-zinc-500 font-mono-num dark:text-zinc-400">
                        {new Date(r.completedAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 pr-3 text-right font-bold text-zinc-950 font-mono-num dark:text-white">
                        {r.score}/{r.maxScore}{' '}
                        <span className="text-xs font-normal text-zinc-500">
                          ({r.percentage}%)
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-right font-semibold text-emerald-600 font-mono-num dark:text-emerald-400">
                        {r.accuracy}%
                      </td>
                      <td className="py-3 pr-3 text-right text-xs text-zinc-500 font-mono-num dark:text-zinc-400">
                        {formatDuration(r.totalTimeSeconds)}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenResult(r)}
                          className="inline-flex items-center gap-1 rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 active:scale-95 dark:bg-white dark:text-black"
                        >
                          <span>Analysis</span>
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
