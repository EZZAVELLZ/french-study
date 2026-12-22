import { week1 } from "./week1";
import { week2 } from "./week2";
import { week3 } from "./week3";
import { week4 } from "./week4";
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

export const LOADED_WEEKS = 4;
export const vocabulary: VocabItem[] = [...week1, ...week2, ...week3, ...week4];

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
