"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VocabEntry } from "./VocabEntry";
import type { VocabItem } from "@/data/types";
import { readProgress } from "@/lib/progress";

export function ReviseDeck({ items }: { items: VocabItem[] }) {
  const [due, setDue] = useState<VocabItem[] | null>(null);

  useEffect(() => {
    const data = readProgress();
    const now = Date.now();
    const dueIds = new Set(
      data.items
        .filter((row) => row.status === "learning" || (row.next_due_at && new Date(row.next_due_at).getTime() <= now))
        .map((row) => row.item_id),
    );
    const studied = new Set(data.items.map((row) => row.item_id));
    const queue = items.filter((item) => dueIds.has(item.id) || (studied.has(item.id) && item.week < 4));
    const fallback = items.filter((item) => studied.has(item.id));
    setDue(queue.length ? queue : fallback);
  }, [items]);

  if (due === null) return <p>Opening revision…</p>;
  if (due.length === 0) {
    return (
      <main className="book">
        <h1>Revision</h1>
        <p className="lede">Read a week first. Noted words then come back here, set out in full.</p>
        <Link className="btn" href="/week/1">
          Open week 1
        </Link>
      </main>
    );
  }
  return (
    <main className="book">
      <h1>Revision</h1>
      <p className="lede">Earlier words, with pronunciation, English and the example sentence together.</p>
      {due.map((item) => (
        <VocabEntry key={item.id} item={item} />
      ))}
    </main>
  );
}
