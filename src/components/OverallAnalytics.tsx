import React, { useMemo } from 'react';
import {
  Award,
  BarChart3,
  Bookmark,
  CheckCircle2,
  Clock,
  ExternalLink,
  Play,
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
      { section: SectionId; topic: string; attempted: number; correct: number; wrong: number; total: number }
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
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Performance Analytics & History</h2>
          <p className="text-sm text-slate-500">
            Cumulative accuracy, section balance, weak-topic diagnostics, and saved questions
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {bookmarkedQuestions.length > 0 && (
            <button
              onClick={launchBookmarkedDrill}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100"
            >
              <Bookmark className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span>Practice {bookmarkedQuestions.length} Saved Qs</span>
            </button>
          )}
          {results.length > 0 && (
            <button
              onClick={onClearHistory}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset Stats</span>
            </button>
          )}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <BarChart3 className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 text-base font-bold text-slate-900">No Completed Tests Yet</h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
            Attempt a Mini AFCAT mock, Sectional Timed Test, or Topic Sprint to unlock section-wise accuracy charts, weak-area detection, and full score history.
          </p>
        </div>
      ) : (
        <>
          {/* Summary KPIs */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Tests Completed</span>
                <Award className="h-4 w-4 text-sky-600" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-slate-900 font-mono-num">
                {results.length}
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                {aggregate.totalQs} questions faced
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Cumulative Accuracy</span>
                <Target className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-emerald-700 font-mono-num">
                {aggregate.overallAccuracy}%
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                {aggregate.totalCorrect}✓ / {aggregate.totalWrong}✗ ({aggregate.totalAttempted} att.)
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Avg Test Score %</span>
                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-slate-900 font-mono-num">
                {Math.round(
                  results.reduce((acc, r) => acc + r.percentage, 0) / results.length
                )}
                %
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Target AFCAT cutoff: ~52%</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Total Practice Time</span>
                <Clock className="h-4 w-4 text-amber-600" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-slate-900 font-mono-num">
                {formatDuration(aggregate.totalTime)}
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                {bookmarkedQuestions.length} saved for revision
              </p>
            </div>
          </div>

          {/* Score Trend + Section Accuracy */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6">
              <h3 className="text-base font-bold text-slate-900">Recent Score % Trend</h3>
              <p className="text-xs text-slate-500">Last {recentTrend.length} tests (dashed line = 52% AFCAT target)</p>

              <div className="mt-5 relative h-44 flex items-end gap-2 pt-4 pb-6 border-b border-slate-200">
                <div
                  className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-amber-500/80"
                  style={{ bottom: 'calc(24px + (100% - 40px) * 0.52)' }}
                >
                  <span className="absolute -top-4 right-0 text-[10px] font-semibold text-amber-700">
                    52% Target
                  </span>
                </div>

                {recentTrend.map((r, i) => {
                  const pct = Math.max(4, Math.min(100, r.percentage));
                  const barTone =
                    r.percentage >= 55
                      ? 'bg-emerald-500'
                      : r.percentage >= 42
                        ? 'bg-sky-500'
                        : 'bg-rose-400';
                  return (
                    <button
                      key={r.id}
                      onClick={() => onOpenResult(r)}
                      title={`${r.testTitle}: ${r.score}/${r.maxScore} (${r.percentage}%)`}
                      className="group relative flex flex-1 flex-col items-center justify-end h-full"
                    >
                      <span className="mb-1 text-[10px] font-bold text-slate-600 font-mono-num">
                        {Math.round(r.percentage)}%
                      </span>
                      <div
                        className={`w-full max-w-[34px] rounded-t-md transition-opacity group-hover:opacity-80 ${barTone}`}
                        style={{ height: `${pct * 0.72}%` }}
                      />
                      <span className="absolute -bottom-5 text-[10px] text-slate-400 font-mono-num">
                        #{i + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6">
              <h3 className="text-base font-bold text-slate-900">Cumulative Section Accuracy</h3>
              <p className="text-xs text-slate-500">Performance across all 4 AFCAT exam pillars</p>

              <div className="mt-4 space-y-3.5">
                {(['english', 'gk', 'maths', 'reasoning'] as SectionId[]).map((secId) => {
                  const meta = SECTION_META[secId];
                  const data = aggregate.bySection[secId];
                  const acc =
                    data.attempted > 0 ? Math.round((data.correct / data.attempted) * 100) : 0;

                  return (
                    <div key={secId} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800">{meta.name}</span>
                        <span className="text-slate-500 font-mono-num">
                          {data.attempted > 0
                            ? `${acc}% Acc (${data.correct}/${data.attempted} • ${formatDuration(data.time)})`
                            : 'Not attempted yet'}
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${meta.barColor}`}
                          style={{ width: `${acc}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Topic Priority Matrix */}
          {aggregate.topicStats.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-base font-bold text-slate-900">
                Topic Accuracy Ranking (Lowest to Highest)
              </h3>
              <p className="text-xs text-slate-500">
                Prioritize revising the top rows with lower accuracy
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {aggregate.topicStats.slice(0, 12).map((t) => {
                  const meta = SECTION_META[t.section];
                  const tone =
                    t.accuracy >= 75
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : t.accuracy >= 50
                        ? 'border-amber-200 bg-amber-50/40'
                        : 'border-rose-200 bg-rose-50/40';
                  return (
                    <div
                      key={`${t.section}-${t.topic}`}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${tone}`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="truncate text-xs font-bold text-slate-800">{t.topic}</div>
                        <div className="text-[11px] text-slate-500">
                          {meta.shortName} • {t.correct}/{t.attempted} right
                        </div>
                      </div>
                      <span className="text-sm font-extrabold text-slate-900 font-mono-num">
                        {t.accuracy}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Test History Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-base font-bold text-slate-900">Completed Test History</h3>
            <p className="text-xs text-slate-500">
              Click any test to reopen its complete scorecard and step-by-step solutions
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="pb-2.5 font-semibold">Test Name</th>
                    <th className="pb-2.5 font-semibold">Date</th>
                    <th className="pb-2.5 text-right font-semibold">Score</th>
                    <th className="pb-2.5 text-right font-semibold">Accuracy</th>
                    <th className="pb-2.5 text-right font-semibold">Time</th>
                    <th className="pb-2.5 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {results.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/80">
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-slate-900">{r.testTitle}</div>
                        <div className="text-[11px] text-slate-500">
                          {r.correct}✓ • {r.wrong}✗ • {r.skipped} skipped
                        </div>
                      </td>
                      <td className="py-3 pr-3 text-xs text-slate-500">
                        {new Date(r.completedAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 pr-3 text-right font-bold text-slate-900 font-mono-num">
                        {r.score}/{r.maxScore}{' '}
                        <span className="text-xs font-normal text-slate-500">({r.percentage}%)</span>
                      </td>
                      <td className="py-3 pr-3 text-right font-semibold text-emerald-700 font-mono-num">
                        {r.accuracy}%
                      </td>
                      <td className="py-3 pr-3 text-right text-xs text-slate-500 font-mono-num">
                        {formatDuration(r.totalTimeSeconds)}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => onOpenResult(r)}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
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
