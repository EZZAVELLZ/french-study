import { vocabulary, WEEK_LEVELS } from "./catalog";
import { quizParagraphs } from "./quiz-paragraphs";

export const QUIZ_LEVELS = ["A1", "A2", "B1"] as const;
export type QuizLevel = (typeof QUIZ_LEVELS)[number];

const LEVEL_LABELS: Record<QuizLevel, string[]> = {
  A1: ["A1", "A1/A2"],
  A2: ["A2", "A1/A2", "A2/B1"],
  B1: ["B1", "A2/B1"],
};

export type QuizVocabulary = { french: string; english: string };

export type QuizCard = {
  kind: "sentence" | "paragraph";
  id: string;
  week: number;
  french: string;
  english: string;
  direct?: string;
  alternatives?: string[];
  vocabulary: QuizVocabulary[];
  startsInFrench: boolean;
};

export function weeksForQuizLevel(level: QuizLevel): number[] {
  const labels = new Set(LEVEL_LABELS[level]);
  return Object.entries(WEEK_LEVELS)
    .filter(([, label]) => labels.has(label))
    .map(([week]) => Number(week))
    .sort((a, b) => a - b);
}

export function shuffle<T>(items: readonly T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function tokens(text: string): string[] {
  return text.toLowerCase().replace(/[’]/g, "'").match(/[\p{L}]+/gu) ?? [];
}

const STOP = new Set([
  "le", "la", "les", "l", "un", "une", "des", "de", "du", "d", "je", "tu", "il", "elle",
  "nous", "vous", "ils", "elles", "on", "se", "s", "à", "a", "en", "et", "est", "j",
]);

function paragraphVocabulary(french: string, levelWeeks: number[], week: number): QuizVocabulary[] {
  const words = new Set(tokens(french));
  const allowed = new Set([...levelWeeks]);
  const matches: { item: QuizVocabulary; priority: number }[] = [];
  const seen = new Set<string>();
  for (const item of vocabulary) {
    if (!allowed.has(item.week)) continue;
    const forms = item.french.split(" / ");
    const first = tokens(forms[0]).filter((t) => !STOP.has(t));
    if (!first.length) continue;
    const found = first.every((t) => {
      if (words.has(t)) return true;
      if (words.has(t + "s") || words.has(t + "e") || words.has(t + "es")) return true;
      if (item.category === "verb" && t.length >= 4) {
        const stem = t.replace(/(er|ir|re|oir)$/, "");
        if (stem.length >= 3) {
          for (const word of words) {
            if (word.startsWith(stem) && word.length <= stem.length + 4) return true;
          }
        }
      }
      return false;
    });
    if (found && !seen.has(item.french)) {
      seen.add(item.french);
      matches.push({
        item: { french: item.french, english: item.english },
        priority: (item.week === week ? 0 : 2) + (item.category === "connector" ? 1 : 0),
      });
    }
  }
  return matches.sort((a, b) => a.priority - b.priority).slice(0, 8).map((m) => m.item);
}

export function cardsForQuizLevel(level: QuizLevel): QuizCard[] {
  const levelWeeks = weeksForQuizLevel(level);
  const weeks = new Set(levelWeeks);
  const sentences = new Map<string, QuizCard>();
  for (const item of vocabulary) {
    if (!weeks.has(item.week)) continue;
    const existing = sentences.get(item.exampleFr);
    const vocab = { french: item.french, english: item.english };
    if (existing) {
      existing.vocabulary.push(vocab);
      continue;
    }
    sentences.set(item.exampleFr, {
      kind: "sentence",
      id: item.id,
      week: item.week,
      french: item.exampleFr,
      english: item.exampleEn,
      vocabulary: [vocab],
      startsInFrench: false,
    });
  }
  const paragraphs: QuizCard[] = quizParagraphs
    .filter((p) => weeks.has(p.week))
    .map((p) => ({
      kind: "paragraph",
      id: p.id,
      week: p.week,
      french: p.fr,
      english: p.en,
      direct: p.direct,
      alternatives: p.alternatives,
      vocabulary: paragraphVocabulary(p.fr, levelWeeks, p.week),
      startsInFrench: false,
    }));
  return [...sentences.values(), ...paragraphs];
}

function preferUnseen(cards: QuizCard[], seen: Set<string>, count: number): QuizCard[] {
  const shuffled = shuffle(cards);
  return [
    ...shuffled.filter((c) => !seen.has(c.id)),
    ...shuffled.filter((c) => seen.has(c.id)),
  ].slice(0, count);
}

export function buildQuiz(
  level: QuizLevel,
  length: number,
  seen: Set<string>,
  previous: QuizCard[] = [],
): QuizCard[] {
  const all = cardsForQuizLevel(level);
  const sentences = all.filter((c) => c.kind === "sentence");
  const paragraphs = all.filter((c) => c.kind === "paragraph");

  let selected: QuizCard[];
  if (length <= 0) {
    selected = all;
  } else {
    const paragraphCount = Math.min(paragraphs.length, Math.max(2, Math.round(length * 0.3)));
    selected = [
      ...preferUnseen(paragraphs, seen, paragraphCount),
      ...preferUnseen(sentences, seen, length - paragraphCount),
    ];
  }

  let deck = shuffle(selected);
  if (deck.length > 1 && previous.length > 1 && deck.every((c, i) => c.id === previous[i]?.id)) {
    deck = [...deck.slice(1), deck[0]];
  }

  // Balance the two directions within each kind, then shuffle the whole quiz.
  const directed: QuizCard[] = [];
  for (const kind of ["sentence", "paragraph"] as const) {
    const group = shuffle(deck.filter((c) => c.kind === kind));
    const offset = Math.random() < 0.5 ? 0 : 1;
    group.forEach((card, i) => directed.push({ ...card, startsInFrench: (i + offset) % 2 === 0 }));
  }
  let result = shuffle(directed);
  if (result.length > 1 && previous.length > 1 && result[0].id === previous[0].id) {
    const j = 1 + Math.floor(Math.random() * (result.length - 1));
    result = [...result];
    [result[0], result[j]] = [result[j], result[0]];
  }
  return result;
}
