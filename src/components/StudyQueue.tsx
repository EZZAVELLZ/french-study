"use client";

import { useEffect, useState } from "react";
import type { VocabItem } from "@/data/types";
import { readProgress } from "@/lib/progress";
import { StudyDeck } from "./StudyDeck";

export function StudyQueue({ items, title }: { items: VocabItem[]; title: string }) {
  const [queue, setQueue] = useState<VocabItem[] | null>(null);

  useEffect(() => {
    const data = readProgress();
    const known = new Set(data.items.filter((row) => row.status === "known").map((row) => row.item_id));
    const remaining = items.filter((item) => !known.has(item.id));
    setQueue(remaining.length ? remaining : items);
  }, [items]);

  if (!queue) return <p>Loading this week’s path…</p>;
  return <StudyDeck items={queue} title={title} />;
}
