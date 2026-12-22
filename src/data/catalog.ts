import { week1 } from "./week1";
import { week2 } from "./week2";
import { week3 } from "./week3";
import { week4 } from "./week4";
import { week5 } from "./week5";
import { week6 } from "./week6";
import { week7 } from "./week7";
import { week8 } from "./week8";
import { week9 } from "./week9";
import { week10 } from "./week10";
import { week11 } from "./week11";
import { week12 } from "./week12";
import { week13 } from "./week13";
import { week14 } from "./week14";
import { week15 } from "./week15";
import { week16 } from "./week16";
import { week17 } from "./week17";
import { week18 } from "./week18";
import { week19 } from "./week19";
import { week20 } from "./week20";
import { grammarTopics } from "./grammar";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  NOUN_TOPICS,
  TARGETS,
  WEEKLY_COUNTS,
  type Category,
  type ListeningSession,
  type NounTopic,
  type VocabItem,
} from "./types";

export const LOADED_WEEKS = 20;

export const WEEK_LEVELS: Record<number, string> = {
  1: "A1",
  2: "A1/A2",
  3: "A2",
  4: "A2",
  5: "A2",
  6: "A2/B1",
  7: "B1",
  8: "B1",
  9: "B1",
  10: "B1",
  11: "B1",
  12: "B1",
  13: "B1",
  14: "B1",
  15: "B1",
  16: "B1",
  17: "B1",
  18: "B1",
  19: "B1",
  20: "B1",
};

export function weekTitle(week: number): string {
  const level = WEEK_LEVELS[week];
  return level ? `Week ${week} (${level})` : `Week ${week}`;
}

export const vocabulary: VocabItem[] = [
  ...week1,
  ...week2,
  ...week3,
  ...week4,
  ...week5,
  ...week6,
  ...week7,
  ...week8,
  ...week9,
  ...week10,
  ...week11,
  ...week12,
  ...week13,
  ...week14,
  ...week15,
  ...week16,
  ...week17,
  ...week18,
  ...week19,
  ...week20,
];

const PRIORITY: Category[] = ["verb", "adverb", "connector", "expression", "adjective", "noun"];

export function itemsForWeek(week: number): VocabItem[] {
  return vocabulary
    .filter((item) => item.week === week)
    .sort((a, b) => PRIORITY.indexOf(a.category) - PRIORITY.indexOf(b.category));
}

export function itemById(id: string): VocabItem | undefined {
  return vocabulary.find((item) => item.id === id);
}

export function nounsByTopic(topic: NounTopic): VocabItem[] {
  return vocabulary.filter((item) => item.category === "noun" && item.topic === topic);
}

export function countsByCategory(): Record<Category, number> {
  const counts = Object.fromEntries(CATEGORIES.map((category) => [category, 0])) as Record<Category, number>;
  for (const item of vocabulary) counts[item.category] += 1;
  return counts;
}

export function listeningSessions(): ListeningSession[] {
  const sessions: ListeningSession[] = [];
  for (let week = 1; week <= LOADED_WEEKS; week += 1) {
    const items = itemsForWeek(week);
    for (let day = 1; day <= 7; day += 1) {
      const start = ((day - 1) * 6) % items.length;
      const slice = [];
      for (let i = 0; i < 6; i += 1) {
        const item = items[(start + i) % items.length];
        slice.push({ itemId: item.id, promptFr: item.exampleFr, answerEn: item.exampleEn });
      }
      sessions.push({
        id: `w${week}-d${day}`,
        week,
        day,
        title: `Week ${week}, day ${day}`,
        items: slice,
      });
    }
  }
  return sessions;
}

export function sessionById(id: string): ListeningSession | undefined {
  return listeningSessions().find((session) => session.id === id);
}

export function grammarForWeek(week: number) {
  return grammarTopics.filter((topic) => topic.week === week);
}

export function weekPlan(week: number) {
  const items = itemsForWeek(week);
  const byCategory = Object.fromEntries(
    CATEGORIES.map((category) => [category, items.filter((item) => item.category === category)]),
  ) as Record<Category, VocabItem[]>;
  return {
    week,
    loaded: week <= LOADED_WEEKS,
    items,
    byCategory,
    grammar: grammarForWeek(week),
    targets: WEEKLY_COUNTS,
  };
}

export const catalogSummary = {
  loadedWeeks: LOADED_WEEKS,
  loadedItems: vocabulary.length,
  targetItems: TARGETS.total,
  targetWeeks: TARGETS.weeks,
  grammarLoaded: grammarTopics.length,
  grammarTotal: grammarTopics.length,
  counts: countsByCategory(),
  targets: TARGETS,
  topics: NOUN_TOPICS,
  categoryLabels: CATEGORY_LABELS,
};

export { grammarTopics, NOUN_TOPICS, CATEGORY_LABELS, TARGETS, WEEKLY_COUNTS };
