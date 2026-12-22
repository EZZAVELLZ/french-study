import { vocabulary, WEEK_LEVELS } from "./catalog";
import { phraseChains } from "./phrases";

export const QUIZ_LEVELS = ["A1", "A2", "B1"] as const;
export type QuizLevel = (typeof QUIZ_LEVELS)[number];

const LEVEL_LABELS: Record<QuizLevel, string[]> = {
  A1: ["A1", "A1/A2"],
  A2: ["A2", "A1/A2", "A2/B1"],
  B1: ["B1", "A2/B1"],
};

export type QuizCard =
  | {
      kind: "vocab";
      id: string;
      week: number;
      french: string;
      english: string;
    }
  | {
      kind: "sentence";
      id: string;
      week: number;
      french: string;
      english: string;
      startsInFrench: boolean;
    };

export function weeksForQuizLevel(level: QuizLevel): number[] {
  const labels = new Set(LEVEL_LABELS[level]);
  return Object.entries(WEEK_LEVELS)
    .filter(([, label]) => labels.has(label))
    .map(([week]) => Number(week))
    .sort((a, b) => a - b);
}

export function cardsForQuizLevel(level: QuizLevel): QuizCard[] {
  const weeks = new Set(weeksForQuizLevel(level));
  const cards: QuizCard[] = [];
  for (const item of vocabulary) {
    if (!weeks.has(item.week)) continue;
    cards.push({
      kind: "vocab",
      id: item.id,
      week: item.week,
      french: item.french,
      english: item.english,
    });
  }
  for (const week of weeks) {
    for (const chain of phraseChains[week] ?? []) {
      for (const item of chain.items) {
        cards.push({
          kind: "sentence",
          id: item.id,
          week,
          french: item.fr,
          english: item.en,
          startsInFrench: false,
        });
      }
    }
  }
  return cards;
}

export function shuffleCards(cards: QuizCard[]): QuizCard[] {
  const next = cards.map((card) => ({ ...card }));
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next.map((card, index) =>
    card.kind === "sentence" ? { ...card, startsInFrench: index % 2 === 0 } : card,
  );
}
