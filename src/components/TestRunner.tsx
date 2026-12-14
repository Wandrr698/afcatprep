import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Flag,
  LayoutGrid,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { Question, QuestionAttempt, SectionId, TestDefinition } from '../types';
import { formatDuration, SECTION_META } from '../utils/analytics';

interface TestRunnerProps {
  test: TestDefinition;
  questions: Question[];
  bookmarks: Set<string>;
  onToggleBookmark: (questionId: string) => void;
  onComplete: (attempts: Record<string, QuestionAttempt>, totalTimeSeconds: number) => void;
  onExit: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export const TestRunner: React.FC<TestRunnerProps> = ({
  test,
  questions,
  bookmarks,
  onToggleBookmark,
  onComplete,
  onExit,
}) => {
  const isUntimed = test.durationMinutes <= 0 || test.mode === 'topic-practice';
  const durationSeconds = test.durationMinutes * 60;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showPaletteMobile, setShowPaletteMobile] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());

  const [attempts, setAttempts] = useState<Record<string, QuestionAttempt>>(() => {
    const init: Record<string, QuestionAttempt> = {};
    questions.forEach((q, idx) => {
      init[q.id] = {
        questionId: q.id,
        selectedOption: null,
        markedForReview: false,
        visited: idx === 0,
        timeSpentSeconds: 0,
      };
    });
    return init;
  });

  const currentQuestion = questions[currentIndex];
  const currentAttempt = attempts[currentQuestion?.id];
  const submittedRef = useRef(false);

  // Track time per second globally and on the current question
  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (!isUntimed && next >= durationSeconds && !submittedRef.current) {
          submittedRef.current = true;
          // Finalize immediately
          setAttempts((curr) => {
            window.setTimeout(() => onComplete(curr, durationSeconds), 0);
            return curr;
          });
        }
        return next;
      });

      setAttempts((prev) => {
        const q = questions[currentIndex];
        if (!q) return prev;
        const curr = prev[q.id];
        if (!curr) return prev;
        return {
          ...prev,
          [q.id]: {
            ...curr,
            timeSpentSeconds: curr.timeSpentSeconds + 1,
          },
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [currentIndex, durationSeconds, isUntimed, onComplete, questions]);

  // Mark visited on index change
  useEffect(() => {
    const q = questions[currentIndex];
    if (!q) return;
    setAttempts((prev) => {
      if (prev[q.id]?.visited) return prev;
      return {
        ...prev,
        [q.id]: {
          ...prev[q.id],
          visited: true,
        },
      };
    });
  }, [currentIndex, questions]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showSubmitModal || showExitModal) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        selectOption(Number(e.key) - 1);
      } else if (e.key === 'ArrowRight') {
        if (currentIndex < questions.length - 1) setCurrentIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) setCurrentIndex((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const selectOption = (optionIdx: number) => {
    if (!currentQuestion) return;
    setAttempts((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...prev[currentQuestion.id],
        selectedOption: optionIdx,
        visited: true,
      },
    }));
  };

  const clearResponse = () => {
    if (!currentQuestion) return;
    setAttempts((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...prev[currentQuestion.id],
        selectedOption: null,
      },
    }));
  };

  const toggleReviewAndNext = () => {
    if (!currentQuestion) return;
    setAttempts((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...prev[currentQuestion.id],
        markedForReview: !prev[currentQuestion.id].markedForReview,
      },
    }));
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const toggleRevealSolution = () => {
    if (!currentQuestion) return;
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(currentQuestion.id)) next.delete(currentQuestion.id);
      else next.add(currentQuestion.id);
      return next;
    });
  };

  const handleSubmit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    onComplete(attempts, elapsedSeconds);
  };

  const summary = useMemo(() => {
    let answered = 0;
    let marked = 0;
    let unattempted = 0;
    for (const q of questions) {
      const att = attempts[q.id];
      if (att?.selectedOption !== null && att?.selectedOption !== undefined) {
        answered++;
      } else {
        unattempted++;
      }
      if (att?.markedForReview) marked++;
    }
    return { answered, marked, unattempted };
  }, [attempts, questions]);

  const sectionFirstIndex = useMemo(() => {
    const map: Partial<Record<SectionId, number>> = {};
    questions.forEach((q, idx) => {
      if (map[q.section] === undefined) {
        map[q.section] = idx;
      }
    });
    return map;
  }, [questions]);

  if (!currentQuestion) return null;

  const remainingSeconds = Math.max(0, durationSeconds - elapsedSeconds);
  const isLowTime = !isUntimed && remainingSeconds <= 180;
  const secMeta = SECTION_META[currentQuestion.section];
  const isRevealed = revealedIds.has(currentQuestion.id);
  const isBookmarked = bookmarks.has(currentQuestion.id);

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      {/* Top Exam Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-slate-900 text-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-sm font-bold sm:text-base">{test.title}</span>
              <span className="hidden rounded bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-sky-300 sm:inline-block">
                {isUntimed ? 'Study Mode' : '+3 / -1 Marking'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Question {currentIndex + 1} of {questions.length} • {secMeta.name}
            </p>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold font-mono-num ${
                isLowTime
                  ? 'animate-pulse bg-rose-600 text-white'
                  : 'bg-slate-800 text-sky-300'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>{isUntimed ? formatDuration(elapsedSeconds) : formatDuration(remainingSeconds)}</span>
            </div>

            <button
              onClick={() => setShowPaletteMobile((v) => !v)}
              className="flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 lg:hidden"
            >
              <LayoutGrid className="h-4 w-4" />
              <span>Grid</span>
            </button>

            <button
              onClick={() => setShowSubmitModal(true)}
              className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Finish</span>
            </button>

            <button
              onClick={() => setShowExitModal(true)}
              title="Exit test"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Section Switcher Bar (for multi-section tests) */}
        {test.sectionsIncluded.length > 1 && (
          <div className="border-t border-slate-800 bg-slate-950/60">
            <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6">
              {test.sectionsIncluded.map((sec) => {
                const startIdx = sectionFirstIndex[sec];
                if (startIdx === undefined) return null;
                const active = currentQuestion.section === sec;
                const secQs = questions.filter((q) => q.section === sec);
                const secAnswered = secQs.filter(
                  (q) => attempts[q.id]?.selectedOption !== null
                ).length;

                return (
                  <button
                    key={sec}
                    onClick={() => setCurrentIndex(startIdx)}
                    className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-1 text-xs font-medium transition ${
                      active
                        ? 'bg-sky-600 text-white'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span>{SECTION_META[sec].shortName}</span>
                    <span className="rounded bg-black/25 px-1.5 py-0.5 text-[10px] font-mono-num">
                      {secAnswered}/{secQs.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main CBT Workspace */}
      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-5 p-4 sm:p-6 lg:grid-cols-12">
        {/* Question Card */}
        <section className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-8 xl:col-span-9">
          {/* Question Meta Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-white font-mono-num">
                Q.{currentIndex + 1}
              </span>
              <span className={`rounded-md border px-2.5 py-0.5 text-xs font-semibold ${secMeta.badgeClass}`}>
                {secMeta.shortName}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {currentQuestion.topic}
              </span>
              <span className="rounded-md bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-500 border border-slate-200">
                {currentQuestion.paper}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono-num">
                {formatDuration(currentAttempt?.timeSpentSeconds ?? 0)}
              </span>
              <button
                onClick={() => onToggleBookmark(currentQuestion.id)}
                className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  isBookmarked
                    ? 'border-amber-300 bg-amber-50 text-amber-700'
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
                <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>

          {/* Question Body */}
          <div className="flex-1 space-y-5 p-5 sm:p-7">
            {currentQuestion.passage && (
              <div className="max-h-60 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Reference Passage
                </div>
                <p className="whitespace-pre-line">{currentQuestion.passage}</p>
              </div>
            )}

            {currentQuestion.svgDiagram && (
              <div
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                dangerouslySetInnerHTML={{ __html: currentQuestion.svgDiagram }}
              />
            )}

            <div className="text-base font-medium leading-relaxed text-slate-900 sm:text-[17px]">
              {currentQuestion.question}
            </div>

            {/* Options */}
            <div className="space-y-2.5 pt-1">
              {currentQuestion.options.map((opt, idx) => {
                const selected = currentAttempt?.selectedOption === idx;
                const isCorrectOpt = idx === currentQuestion.correctIndex;

                let optionStyle =
                  'border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/40 text-slate-800';
                let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

                if (isRevealed) {
                  if (isCorrectOpt) {
                    optionStyle = 'border-emerald-500 bg-emerald-50/80 text-emerald-950 ring-1 ring-emerald-500';
                    badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
                  } else if (selected && !isCorrectOpt) {
                    optionStyle = 'border-rose-400 bg-rose-50/80 text-rose-950 ring-1 ring-rose-400';
                    badgeStyle = 'bg-rose-600 text-white border-rose-600';
                  }
                } else if (selected) {
                  optionStyle = 'border-sky-600 bg-sky-50 text-slate-900 ring-1 ring-sky-600';
                  badgeStyle = 'bg-sky-600 text-white border-sky-600';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectOption(idx)}
                    className={`flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all ${optionStyle}`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${badgeStyle}`}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                    <span className="flex-1 text-sm leading-relaxed sm:text-[15px]">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Instant Solution Box (Available in Study Mode) */}
            {isUntimed && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={toggleRevealSolution}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  <Eye className="h-4 w-4 text-sky-600" />
                  <span>{isRevealed ? 'Hide Solution' : 'Check Answer & Solution'}</span>
                </button>

                {isRevealed && (
                  <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-slate-800">
                    <div className="mb-1 flex items-center gap-2 font-bold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        Correct Answer: Option ({OPTION_LABELS[currentQuestion.correctIndex]})
                      </span>
                    </div>
                    <p className="leading-relaxed text-slate-700">{currentQuestion.solution}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-3.5 rounded-b-2xl">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clearResponse}
                disabled={currentAttempt?.selectedOption === null}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>

              <button
                type="button"
                onClick={toggleReviewAndNext}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  currentAttempt?.markedForReview
                    ? 'border-amber-400 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                <span>{currentAttempt?.markedForReview ? 'Unmark & Next' : 'Mark for Review & Next'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <span>Save & Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit Test</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Question Palette Sidebar */}
        <aside
          className={`${
            showPaletteMobile ? 'block' : 'hidden'
          } rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-4 lg:block xl:col-span-3 lg:sticky lg:top-28 lg:self-start`}
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Question Palette</h3>
            <span className="text-xs text-slate-500 font-mono-num">
              {summary.answered}/{questions.length} done
            </span>
          </div>

          <div className="mb-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center text-[11px]">
            <div>
              <div className="font-bold text-emerald-700 font-mono-num">{summary.answered}</div>
              <div className="text-slate-500">Answered</div>
            </div>
            <div>
              <div className="font-bold text-amber-600 font-mono-num">{summary.marked}</div>
              <div className="text-slate-500">Review</div>
            </div>
            <div>
              <div className="font-bold text-slate-700 font-mono-num">{summary.unattempted}</div>
              <div className="text-slate-500">Left</div>
            </div>
          </div>

          <div className="grid max-h-[360px] grid-cols-5 gap-2 overflow-y-auto pr-1 sm:grid-cols-6 lg:grid-cols-5">
            {questions.map((q, idx) => {
              const att = attempts[q.id];
              const isCurr = idx === currentIndex;
              const isAns = att?.selectedOption !== null && att?.selectedOption !== undefined;
              const isRev = att?.markedForReview;

              let btnClass = 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';
              if (isAns && isRev) {
                btnClass = 'bg-indigo-600 text-white border-indigo-600';
              } else if (isAns) {
                btnClass = 'bg-emerald-600 text-white border-emerald-600';
              } else if (isRev) {
                btnClass = 'bg-amber-400 text-slate-900 border-amber-500';
              } else if (att?.visited) {
                btnClass = 'bg-rose-50 text-rose-700 border-rose-200';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowPaletteMobile(false);
                  }}
                  className={`relative flex h-9 items-center justify-center rounded-lg border text-xs font-bold font-mono-num transition ${btnClass} ${
                    isCurr ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-amber-400" />
              <span>Marked Review</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-rose-100 border border-rose-300" />
              <span>Visited / Unans.</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-slate-200" />
              <span>Not Visited</span>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-slate-400">
            Shortcuts: Keys <kbd className="rounded bg-slate-100 px-1">1</kbd>–<kbd className="rounded bg-slate-100 px-1">4</kbd> select, <kbd className="rounded bg-slate-100 px-1">←</kbd>/<kbd className="rounded bg-slate-100 px-1">→</kbd> navigate.
          </p>
        </aside>
      </main>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">Submit Test & View Analysis?</h3>
            <p className="mt-1 text-sm text-slate-600">
              Review your attempt summary before finalizing your scorecard.
            </p>

            <div className="my-5 grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-4 text-center">
              <div>
                <div className="text-xl font-bold text-emerald-600 font-mono-num">{summary.answered}</div>
                <div className="text-xs text-slate-500">Answered</div>
              </div>
              <div>
                <div className="text-xl font-bold text-amber-600 font-mono-num">{summary.marked}</div>
                <div className="text-xs text-slate-500">Marked</div>
              </div>
              <div>
                <div className="text-xl font-bold text-slate-700 font-mono-num">{summary.unattempted}</div>
                <div className="text-xs text-slate-500">Unattempted</div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Continue Test
              </button>
              <button
                onClick={handleSubmit}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                Submit & Analyze
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Modal */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center gap-3 text-amber-600">
              <AlertTriangle className="h-6 w-6" />
              <h3 className="text-lg font-bold text-slate-900">Leave Current Session?</h3>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Your current progress won't be saved to analytics unless you submit the test.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                onClick={() => setShowExitModal(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Resume
              </button>
              <button
                onClick={onExit}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
              >
                Exit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
