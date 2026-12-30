import { BUILDER_TENSES, SKILLS, type BuilderTense, type Skill } from "@/data/tense-builder";

export type SkillRecord = {
  attempts: number;
  correct: number;
  streak: number;
  dueAt: string | null;
};

export type TenseRecord = Record<Skill, SkillRecord>;

export type TenseProgress = {
  tenses: Partial<Record<BuilderTense, TenseRecord>>;
  lessons: Record<string, { completed: boolean; score: number }>;
};

const STORAGE_KEY = "ezra-french-study-tense-progress";

const EMPTY_SKILL: SkillRecord = { attempts: 0, correct: 0, streak: 0, dueAt: null };

function emptyTense(): TenseRecord {
  return {
    recognition: { ...EMPTY_SKILL },
    meaning: { ...EMPTY_SKILL },
    conjugation: { ...EMPTY_SKILL },
    construction: { ...EMPTY_SKILL },
    listening: { ...EMPTY_SKILL },
  };
}

export function emptyTenseProgress(): TenseProgress {
  return { tenses: {}, lessons: {} };
}

export function readTenseProgress(): TenseProgress {
  if (typeof window === "undefined") return emptyTenseProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyTenseProgress();
    const parsed = JSON.parse(raw) as Partial<TenseProgress>;
    return {
      tenses: parsed.tenses && typeof parsed.tenses === "object" ? parsed.tenses : {},
      lessons: parsed.lessons && typeof parsed.lessons === "object" ? parsed.lessons : {},
    };
  } catch {
    return emptyTenseProgress();
  }
}

function writeTenseProgress(progress: TenseProgress): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function tenseRecord(progress: TenseProgress, tense: BuilderTense): TenseRecord {
  const current = progress.tenses[tense];
  const next = emptyTense();
  if (!current) return next;
  for (const skill of SKILLS) {
    next[skill.id] = { ...EMPTY_SKILL, ...current[skill.id] };
  }
  return next;
}

export function recordTenseAnswer(tense: BuilderTense, skill: Skill, correct: boolean): TenseProgress {
  const progress = readTenseProgress();
  const record = tenseRecord(progress, tense);
  const skillState = record[skill];
  const streak = correct ? skillState.streak + 1 : 0;
  const days = correct ? (streak >= 3 ? 7 : streak === 2 ? 3 : 1) : 0;
  const due = new Date();
  due.setDate(due.getDate() + days);
  record[skill] = {
    attempts: skillState.attempts + 1,
    correct: skillState.correct + (correct ? 1 : 0),
    streak,
    dueAt: due.toISOString(),
  };
  progress.tenses[tense] = record;
  writeTenseProgress(progress);
  return progress;
}

export function markLesson(lessonId: string, score: number): TenseProgress {
  const progress = readTenseProgress();
  progress.lessons[lessonId] = { completed: true, score };
  writeTenseProgress(progress);
  return progress;
}

export function skillReady(record: SkillRecord | undefined): boolean {
  if (!record) return false;
  return record.correct >= 3 && record.streak >= 2;
}

export function tenseMastered(progress: TenseProgress, tense: BuilderTense): boolean {
  const record = progress.tenses[tense];
  if (!record) return false;
  return (["recognition", "meaning", "conjugation", "construction"] as Skill[]).every((skill) => skillReady(record[skill]));
}

export function dueReviews(progress: TenseProgress, now = new Date()): { tense: BuilderTense; skill: Skill }[] {
  const due: { tense: BuilderTense; skill: Skill }[] = [];
  for (const tense of BUILDER_TENSES) {
    const record = progress.tenses[tense.id];
    if (!record) continue;
    for (const skill of SKILLS) {
      const state = record[skill.id];
      if (state.attempts > 0 && state.dueAt && new Date(state.dueAt) <= now) {
        due.push({ tense: tense.id, skill: skill.id });
      }
    }
  }
  return due;
}

export function skillPercent(record: SkillRecord | undefined): number {
  if (!record || record.attempts === 0) return 0;
  return Math.round((record.correct / record.attempts) * 100);
}
