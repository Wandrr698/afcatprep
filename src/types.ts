export type SectionId = 'english' | 'gk' | 'maths' | 'reasoning';

export interface Question {
  id: string;
  paper: string;
  year: number;
  qnum?: number;
  section: SectionId;
  topic: string;
  passage?: string | null;
  svgDiagram?: string; // Optional crisp inline SVG for Venn diagrams / visual reasoning
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  solution: string;
}

export type TestMode = 'mini-afcat' | 'sectional' | 'topic-timed' | 'topic-practice' | 'full-pyq';

export interface TestDefinition {
  id: string;
  title: string;
  subtitle: string;
  mode: TestMode;
  section?: SectionId; // For sectional tests
  topic?: string; // For topic tests
  year?: number;
  durationMinutes: number; // 0 for untimed practice
  questionIds: string[];
  sectionsIncluded: SectionId[];
  badge?: string;
}

export interface QuestionAttempt {
  questionId: string;
  selectedOption: number | null; // 0-3 or null
  markedForReview: boolean;
  visited: boolean;
  timeSpentSeconds: number;
}

export interface SectionMetrics {
  section: SectionId;
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  score: number;
  maxScore: number;
  accuracy: number;
  timeSpentSeconds: number;
}

export interface TopicMetrics {
  topic: string;
  section: SectionId;
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  accuracy: number;
  timeSpentSeconds: number;
}

export interface TestResult {
  id: string;
  testId: string;
  testTitle: string;
  mode: TestMode;
  completedAt: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  score: number; // +3 for correct, -1 for wrong
  maxScore: number;
  percentage: number;
  accuracy: number;
  totalTimeSeconds: number;
  durationLimitSeconds: number;
  sectionBreakdown: SectionMetrics[];
  topicBreakdown: TopicMetrics[];
  attempts: Record<string, QuestionAttempt>;
  questionIds: string[];
}
