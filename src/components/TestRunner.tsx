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

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (!isUntimed && next >= durationSeconds && !submittedRef.current) {
          submittedRef.current = true;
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
    <div className="flex min-h-screen flex-col bg-[#f4f4f6] text-zinc-900 transition-colors duration-300 dark:bg-black dark:text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f4f4f6]/90 backdrop-blur-xl dark:border-white/10 dark:bg-black/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#d71921] animate-glyph-pulse dark:bg-[#ff2d37]" />
              <span className="truncate text-sm font-bold text-zinc-950 sm:text-base dark:text-white">
                {test.title}
              </span>
              <span className="hidden rounded-full border border-black/10 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 sm:inline-block dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-300">
                {isUntimed ? 'Study Mode' : '+3 / -1'}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-zinc-500 font-mono-num dark:text-zinc-400">
              Q {currentIndex + 1}/{questions.length} • {secMeta.name}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-bold font-mono-num transition ${
                isLowTime
                  ? 'animate-pulse border-[#d71921] bg-[#d71921] text-white dark:border-[#ff2d37] dark:bg-[#ff2d37]'
                  : 'border-black/15 bg-white text-zinc-950 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-white'
              }`}
            >
              <Clock className="h-3.5 w-3.5 text-[#d71921] dark:text-[#ff2d37]" />
              <span className="font-nothing tracking-normal">
                {isUntimed ? formatDuration(elapsedSeconds) : formatDuration(remainingSeconds)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowPaletteMobile((v) => !v)}
              className="flex items-center gap-1 rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 lg:hidden dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-200 dark:hover:bg-white/10"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-1.5 text-xs font-bold text-white transition hover:opacity-90 active:scale-95 dark:bg-white dark:text-black"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Finish</span>
            </button>

            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              title="Exit test"
              aria-label="Exit test"
              className="rounded-full border border-transparent p-1.5 text-zinc-500 transition hover:border-black/15 hover:bg-white hover:text-zinc-950 dark:text-zinc-400 dark:hover:border-white/15 dark:hover:bg-[#0c0c0e] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {test.sectionsIncluded.length > 1 && (
          <div className="border-t border-black/10 bg-white/70 dark:border-white/10 dark:bg-[#0c0c0e]/90">
            <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-1.5 sm:px-6">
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
                    type="button"
                    onClick={() => setCurrentIndex(startIdx)}
                    className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#d71921] text-white dark:bg-[#ff2d37]'
                        : 'text-zinc-600 hover:bg-black/5 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white'
                    }`}
                  >
                    <span>{SECTION_META[sec].shortName}</span>
                    <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[10px] font-mono-num dark:bg-white/15">
                      {secAnswered}/{secQs.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-5 p-4 sm:p-6 lg:grid-cols-12">
        <section className="animate-nothing-rise flex flex-col rounded-3xl border border-black/10 bg-white dark:border-white/10 dark:bg-[#0c0c0e] lg:col-span-8 xl:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 px-5 py-3.5 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-zinc-950 px-3 py-1 text-xs font-bold text-white font-mono-num dark:bg-white dark:text-black">
                Q.{currentIndex + 1}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${secMeta.badgeClass}`}
              >
                {secMeta.shortName}
              </span>
              <span className="rounded-full border border-black/10 bg-[#f4f4f6] px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-black dark:text-zinc-300">
                {currentQuestion.topic}
              </span>
              <span className="rounded-full border border-black/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                {currentQuestion.paper}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500 font-mono-num dark:text-zinc-400">
                {formatDuration(currentAttempt?.timeSpentSeconds ?? 0)}
              </span>
              <button
                type="button"
                onClick={() => onToggleBookmark(currentQuestion.id)}
                className={`flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition active:scale-95 ${
                  isBookmarked
                    ? 'border-amber-400/50 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : 'border-black/15 text-zinc-600 hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-white/10'
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${
                    isBookmarked ? 'fill-amber-400 text-amber-500' : ''
                  }`}
                />
                <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-5 p-5 sm:p-7">
            {currentQuestion.passage && (
              <div className="max-h-60 overflow-y-auto rounded-2xl border border-black/10 bg-[#f4f4f6] p-4 text-sm leading-relaxed text-zinc-700 dark:border-white/10 dark:bg-black dark:text-zinc-300">
                <div className="mb-1.5 text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                  Reference Passage
                </div>
                <p className="whitespace-pre-line">{currentQuestion.passage}</p>
              </div>
            )}

            {currentQuestion.svgDiagram && (
              <div
                className="rounded-2xl border border-black/10 bg-[#f4f4f6] p-4 dark:border-white/10 dark:bg-black"
                dangerouslySetInnerHTML={{ __html: currentQuestion.svgDiagram }}
              />
            )}

            <div className="text-base font-medium leading-relaxed text-zinc-950 sm:text-[17px] dark:text-white">
              {currentQuestion.question}
            </div>

            <div className="space-y-2.5 pt-1">
              {currentQuestion.options.map((opt, idx) => {
                const selected = currentAttempt?.selectedOption === idx;
                const isCorrectOpt = idx === currentQuestion.correctIndex;

                let optionStyle =
                  'border-black/10 bg-white text-zinc-800 hover:border-black/30 hover:bg-[#f4f4f6] dark:border-white/10 dark:bg-black dark:text-zinc-200 dark:hover:border-white/30 dark:hover:bg-white/[0.04]';
                let badgeStyle =
                  'border-black/15 bg-[#f4f4f6] text-zinc-800 dark:border-white/15 dark:bg-[#16161a] dark:text-zinc-200';

                if (isRevealed) {
                  if (isCorrectOpt) {
                    optionStyle =
                      'border-emerald-500 bg-emerald-500/10 text-emerald-950 ring-1 ring-emerald-500 dark:text-emerald-200';
                    badgeStyle = 'border-emerald-500 bg-emerald-600 text-white';
                  } else if (selected && !isCorrectOpt) {
                    optionStyle =
                      'border-[#d71921] bg-[#d71921]/10 text-zinc-950 ring-1 ring-[#d71921] dark:border-[#ff2d37] dark:ring-[#ff2d37] dark:text-white';
                    badgeStyle =
                      'border-[#d71921] bg-[#d71921] text-white dark:bg-[#ff2d37]';
                  }
                } else if (selected) {
                  optionStyle =
                    'border-zinc-950 bg-zinc-950/[0.03] text-zinc-950 ring-1 ring-zinc-950 dark:border-white dark:bg-white/[0.06] dark:text-white dark:ring-white';
                  badgeStyle =
                    'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-black';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectOption(idx)}
                    className={`flex w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200 active:scale-[0.995] ${optionStyle}`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold font-mono-num ${badgeStyle}`}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                    <span className="flex-1 text-sm leading-relaxed sm:text-[15px]">{opt}</span>
                  </button>
                );
              })}
            </div>

            {isUntimed && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={toggleRevealSolution}
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#f4f4f6] px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-200 dark:border-white/15 dark:bg-black dark:text-zinc-200 dark:hover:bg-white/10"
                >
                  <Eye className="h-4 w-4 text-[#d71921] dark:text-[#ff2d37]" />
                  <span>{isRevealed ? 'Hide Solution' : 'Check Answer & Solution'}</span>
                </button>

                {isRevealed && (
                  <div className="animate-nothing-rise mt-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-zinc-800 dark:text-zinc-200">
                    <div className="mb-1 flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        Correct Answer: Option ({OPTION_LABELS[currentQuestion.correctIndex]})
                      </span>
                    </div>
                    <p className="leading-relaxed">{currentQuestion.solution}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-b-3xl border-t border-black/10 bg-[#f4f4f6]/70 px-5 py-3.5 dark:border-white/10 dark:bg-black/50">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clearResponse}
                disabled={currentAttempt?.selectedOption === null}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-40 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-200 dark:hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>

              <button
                type="button"
                onClick={toggleReviewAndNext}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                  currentAttempt?.markedForReview
                    ? 'border-amber-400 bg-amber-400/20 text-amber-800 dark:text-amber-300'
                    : 'border-black/15 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-200 dark:hover:bg-white/10'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                <span>
                  {currentAttempt?.markedForReview ? 'Unmark & Next' : 'Review & Next'}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-full border border-black/15 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-40 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-zinc-200 dark:hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 active:scale-95 dark:bg-white dark:text-black"
                >
                  <span>Save &amp; Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#d71921] px-4 py-2 text-xs font-bold text-white transition hover:brightness-110 active:scale-95 dark:bg-[#ff2d37]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit Test</span>
                </button>
              )}
            </div>
          </div>
        </section>

        <aside
          className={`${
            showPaletteMobile ? 'block' : 'hidden'
          } rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0c0c0e] lg:sticky lg:top-28 lg:col-span-4 lg:block lg:self-start xl:col-span-3`}
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-zinc-950 dark:text-white">Palette</h3>
            <span className="text-xs text-zinc-500 font-mono-num dark:text-zinc-400">
              {summary.answered}/{questions.length}
            </span>
          </div>

          <div className="mb-4 grid grid-cols-3 gap-2 rounded-2xl border border-black/10 bg-[#f4f4f6] p-2.5 text-center text-[11px] dark:border-white/10 dark:bg-black">
            <div>
              <div className="font-bold text-emerald-600 font-mono-num dark:text-emerald-400">
                {summary.answered}
              </div>
              <div className="text-zinc-500">Answered</div>
            </div>
            <div>
              <div className="font-bold text-amber-600 font-mono-num dark:text-amber-400">
                {summary.marked}
              </div>
              <div className="text-zinc-500">Review</div>
            </div>
            <div>
              <div className="font-bold text-zinc-800 font-mono-num dark:text-zinc-200">
                {summary.unattempted}
              </div>
              <div className="text-zinc-500">Left</div>
            </div>
          </div>

          <div className="grid max-h-[360px] grid-cols-5 gap-2 overflow-y-auto pr-1 sm:grid-cols-6 lg:grid-cols-5">
            {questions.map((q, idx) => {
              const att = attempts[q.id];
              const isCurr = idx === currentIndex;
              const isAns = att?.selectedOption !== null && att?.selectedOption !== undefined;
              const isRev = att?.markedForReview;

              let btnClass =
                'border-black/10 bg-[#f4f4f6] text-zinc-700 hover:border-black/25 dark:border-white/10 dark:bg-black dark:text-zinc-300 dark:hover:border-white/25';
              if (isAns && isRev) {
                btnClass = 'border-indigo-500 bg-indigo-600 text-white';
              } else if (isAns) {
                btnClass = 'border-emerald-500 bg-emerald-600 text-white';
              } else if (isRev) {
                btnClass = 'border-amber-400 bg-amber-400 text-zinc-950';
              } else if (att?.visited) {
                btnClass =
                  'border-[#d71921]/40 bg-[#d71921]/10 text-[#d71921] dark:border-[#ff2d37]/40 dark:text-[#ff2d37]';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowPaletteMobile(false);
                  }}
                  className={`flex h-9 items-center justify-center rounded-xl border text-xs font-bold font-mono-num transition ${btnClass} ${
                    isCurr
                      ? 'ring-2 ring-[#d71921] ring-offset-2 ring-offset-white dark:ring-[#ff2d37] dark:ring-offset-[#0c0c0e]'
                      : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-y-1.5 border-t border-black/10 pt-3 text-[11px] text-zinc-600 dark:border-white/10 dark:text-zinc-400">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span>Review</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-[#d71921] bg-[#d71921]/20" />
              <span>Visited</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/40" />
              <span>Unvisited</span>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-zinc-500">
            Keys{' '}
            <kbd className="rounded border border-black/15 px-1 font-mono-num dark:border-white/15">
              1
            </kbd>
            –
            <kbd className="rounded border border-black/15 px-1 font-mono-num dark:border-white/15">
              4
            </kbd>{' '}
            select,{' '}
            <kbd className="rounded border border-black/15 px-1 font-mono-num dark:border-white/15">
              ←
            </kbd>
            /
            <kbd className="rounded border border-black/15 px-1 font-mono-num dark:border-white/15">
              →
            </kbd>{' '}
            move.
          </p>
        </aside>
      </main>

      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="animate-nothing-rise w-full max-w-md rounded-3xl border border-black/15 bg-white p-6 dark:border-white/15 dark:bg-[#0c0c0e]">
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
              Submit Test &amp; View Analysis?
            </h3>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Review your attempt summary before finalizing your scorecard.
            </p>

            <div className="my-5 grid grid-cols-3 gap-3 rounded-2xl border border-black/10 bg-[#f4f4f6] p-4 text-center dark:border-white/10 dark:bg-black">
              <div>
                <div className="text-xl font-bold text-emerald-600 font-mono-num dark:text-emerald-400">
                  {summary.answered}
                </div>
                <div className="text-xs text-zinc-500">Answered</div>
              </div>
              <div>
                <div className="text-xl font-bold text-amber-600 font-mono-num dark:text-amber-400">
                  {summary.marked}
                </div>
                <div className="text-xs text-zinc-500">Marked</div>
              </div>
              <div>
                <div className="text-xl font-bold text-zinc-800 font-mono-num dark:text-zinc-200">
                  {summary.unattempted}
                </div>
                <div className="text-xs text-zinc-500">Left</div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/10"
              >
                Continue
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-full bg-[#d71921] px-4 py-2 text-sm font-bold text-white hover:brightness-110 dark:bg-[#ff2d37]"
              >
                Submit &amp; Analyze
              </button>
            </div>
          </div>
        </div>
      )}

      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="animate-nothing-rise w-full max-w-md rounded-3xl border border-black/15 bg-white p-6 dark:border-white/15 dark:bg-[#0c0c0e]">
            <div className="flex items-center gap-3 text-[#d71921] dark:text-[#ff2d37]">
              <AlertTriangle className="h-6 w-6" />
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                Leave Current Session?
              </h3>
            </div>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Unsaved progress won&apos;t appear in analytics unless you submit the test.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/10"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={onExit}
                className="rounded-full bg-zinc-950 px-4 py-2 text-sm font-bold text-white hover:opacity-90 dark:bg-white dark:text-black"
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
