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

  // Pacing analysis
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
          label: 'Above AFCAT Qualifying Benchmark (~52%)',
          tone: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        }
      : result.percentage >= 42
        ? {
            label: 'Borderline Cutoff Range (42%–54%)',
            tone: 'bg-amber-50 text-amber-800 border-amber-200',
          }
        : {
            label: 'Below Target Cutoff (<42% — Focus on Accuracy)',
            tone: 'bg-rose-50 text-rose-800 border-rose-200',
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
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">{result.testTitle}</h1>
            <p className="text-xs text-slate-500">
              Completed {new Date(result.completedAt).toLocaleString()} • {result.totalQuestions} Questions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${benchmarkStatus.tone}`}>
            {benchmarkStatus.label}
          </span>
          {onRetryWrong && wrongQuestions.length > 0 && (
            <button
              onClick={handleReattemptWrong}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Practice {wrongQuestions.length} Wrong Qs</span>
            </button>
          )}
        </div>
      </div>

      {/* Top KPI Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Net Score</span>
            <Award className="h-4 w-4 text-sky-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900 font-mono-num">
              {result.score}
            </span>
            <span className="text-sm font-semibold text-slate-400 font-mono-num">
              / {result.maxScore}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            +{result.correct * 3} earned, −{result.wrong} penalty ({result.percentage}%)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Accuracy</span>
            <Target className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-700 font-mono-num">
            {result.accuracy}%
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            {result.correct} right of {result.attempted} attempted
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Attempt Breakdown</span>
            <TrendingUp className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm font-bold font-mono-num">
            <span className="text-emerald-600">{result.correct}✓</span>
            <span className="text-rose-600">{result.wrong}✗</span>
            <span className="text-slate-400">{result.skipped}–</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Attempt Rate: {Math.round((result.attempted / result.totalQuestions) * 100)}%
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Time Taken</span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 font-mono-num">
            {formatDuration(result.totalTimeSeconds)}
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Avg {avgTimePerQ}s per question
          </p>
        </div>

        <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:col-span-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Pacing Profile</span>
            <Flame className="h-4 w-4 text-orange-500" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
            <div className="rounded bg-emerald-50 px-2 py-1 text-emerald-800 font-mono-num">
              Fast ✓: {pacing.fastCorrect}
            </div>
            <div className="rounded bg-rose-50 px-2 py-1 text-rose-800 font-mono-num">
              Rushed ✗: {pacing.rushedWrong}
            </div>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500">
            Slow ✗ (≥30s): {pacing.drainWrong}
          </p>
        </div>
      </div>

      {/* Section-wise Breakdown + Topic Strengths/Weaknesses */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Section Breakdown */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <h2 className="text-base font-bold text-slate-900">Section-Wise Score & Accuracy</h2>
          <p className="text-xs text-slate-500">
            Detailed split across AFCAT sections with +3/-1 scoring and time spent
          </p>

          <div className="mt-4 space-y-4">
            {result.sectionBreakdown.map((sec) => {
              const meta = SECTION_META[sec.section];
              const scorePct =
                sec.maxScore > 0 ? Math.max(0, Math.round((sec.score / sec.maxScore) * 100)) : 0;
              return (
                <div key={sec.section} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${meta.badgeClass}`}>
                        {meta.shortName}
                      </span>
                      <span className="text-xs text-slate-500 font-mono-num">
                        {sec.correct}✓ / {sec.wrong}✗ / {sec.skipped}– ({sec.total} Qs)
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-semibold font-mono-num">
                      <span className="text-slate-700">
                        Score: {sec.score}/{sec.maxScore}
                      </span>
                      <span className="text-emerald-700">Acc: {sec.accuracy}%</span>
                      <span className="text-slate-500">{formatDuration(sec.timeSpentSeconds)}</span>
                    </div>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full transition-all ${meta.barColor}`}
                      style={{ width: `${scorePct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Topic Diagnosis */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
          <h2 className="text-base font-bold text-slate-900">Topic-Wise Diagnosis</h2>
          <p className="text-xs text-slate-500">
            Identify high-scoring strengths and topics needing revision
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Strong Topics (≥75% Accuracy)
              </h3>
              {strongTopics.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {strongTopics.map((t) => (
                    <span
                      key={`${t.section}-${t.topic}`}
                      className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
                    >
                      {t.topic} ({t.correct}/{t.attempted})
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-1 text-xs text-slate-400">No topic reached ≥75% accuracy in this test.</p>
              )}
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700">
                Focus Areas (&lt;55% Accuracy)
              </h3>
              {weakTopics.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {weakTopics.map((t) => (
                    <span
                      key={`${t.section}-${t.topic}`}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-800"
                    >
                      {t.topic} ({t.correct}/{t.attempted})
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-1 text-xs text-slate-400">Great job — no weak attempted topics below 55%!</p>
              )}
            </div>

            <div className="max-h-48 overflow-y-auto border-t border-slate-100 pt-3">
              <table className="w-full text-left text-xs">
                <thead className="text-slate-400">
                  <tr>
                    <th className="pb-1.5 font-medium">Topic</th>
                    <th className="pb-1.5 text-right font-medium">C / W / T</th>
                    <th className="pb-1.5 text-right font-medium">Acc</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {result.topicBreakdown.map((t) => (
                    <tr key={`${t.section}-${t.topic}`}>
                      <td className="py-1.5 pr-2 font-medium text-slate-700">
                        <span>{t.topic}</span>
                        <span className="ml-1.5 text-[10px] font-normal text-slate-400">
                          ({SECTION_META[t.section].shortName})
                        </span>
                      </td>
                      <td className="py-1.5 text-right font-mono-num text-slate-600">
                        {t.correct}/{t.wrong}/{t.total}
                      </td>
                      <td className="py-1.5 text-right font-semibold font-mono-num text-slate-800">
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

      {/* Detailed Solutions & Question Review */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Detailed Solutions & Answer Key ({filteredQuestions.length})
            </h2>
            <p className="text-xs text-slate-500">
              Inspect every question, your selected option, and the complete step-by-step explanation
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search question or topic..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', `All (${questions.length})`],
                ['wrong', `Incorrect (${result.wrong})`],
                ['correct', `Correct (${result.correct})`],
                ['skipped', `Skipped (${result.skipped})`],
                ['marked', 'Marked'],
                ['bookmarked', 'Saved'],
              ] as Array<[FilterStatus, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setStatusFilter(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === key
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {result.sectionBreakdown.length > 1 && (
            <div className="flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={sectionFilter}
                onChange={(e) => setSectionFilter(e.target.value as SectionId | 'all')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:outline-none"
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

        {/* Questions List */}
        <div className="mt-5 space-y-5">
          {filteredQuestions.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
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
                className={`rounded-2xl border p-5 transition ${
                  isCorrect
                    ? 'border-emerald-200 bg-emerald-50/20'
                    : isWrong
                      ? 'border-rose-200 bg-rose-50/20'
                      : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white font-mono-num">
                      Q.{globalIdx + 1}
                    </span>
                    <span className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${secMeta.badgeClass}`}>
                      {secMeta.shortName}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                      {q.topic}
                    </span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[11px] text-slate-500 border border-slate-200">
                      {q.paper}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-slate-500 font-mono-num">
                      {formatDuration(att?.timeSpentSeconds ?? 0)}
                    </span>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" /> +3 Marks
                      </span>
                    ) : isWrong ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800">
                        <XCircle className="h-3.5 w-3.5" /> −1 Mark
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                        <MinusCircle className="h-3.5 w-3.5" /> Skipped
                      </span>
                    )}
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 hover:bg-slate-50"
                      title="Bookmark question"
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`}
                      />
                    </button>
                  </div>
                </div>

                {q.passage && (
                  <div className="mt-3 max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                    {q.passage}
                  </div>
                )}

                {q.svgDiagram && (
                  <div
                    className="mt-3 rounded-xl border border-slate-200 bg-white p-3"
                    dangerouslySetInnerHTML={{ __html: q.svgDiagram }}
                  />
                )}

                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px]">
                  {q.question}
                </p>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const isAns = oIdx === q.correctIndex;
                    const isUserPick = oIdx === sel;
                    let cls = 'border-slate-200 bg-white text-slate-700';
                    if (isAns) {
                      cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                    } else if (isUserPick && !isAns) {
                      cls = 'border-rose-400 bg-rose-50 text-rose-950';
                    }

                    return (
                      <div
                        key={oIdx}
                        className={`flex items-start gap-2.5 rounded-xl border px-3 py-2 text-xs sm:text-sm ${cls}`}
                      >
                        <span className="font-bold">{OPTION_LABELS[oIdx]}.</span>
                        <span className="flex-1">{opt}</span>
                        {isAns && (
                          <span className="shrink-0 text-[11px] font-bold text-emerald-700">
                            Correct
                          </span>
                        )}
                        {isUserPick && !isAns && (
                          <span className="shrink-0 text-[11px] font-bold text-rose-700">
                            Your Pick
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <span className="font-bold text-slate-900">Solution: </span>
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
