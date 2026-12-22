"use client";

import { useState } from "react";
import type { VocabItem } from "@/data/types";
import { VocabEntry } from "./VocabEntry";

export function VocabTable({ items }: { items: VocabItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = items.find((item) => item.id === openId) ?? null;

  return (
    <div className="vocab-table-wrap">
      <div className="vocab-table" role="list">
        {items.map((item) => {
          const expanded = item.id === openId;
          return (
            <button
              key={item.id}
              type="button"
              className={expanded ? "word-btn open" : "word-btn"}
              aria-expanded={expanded}
              onClick={() => setOpenId(expanded ? null : item.id)}
            >
              {item.french}
            </button>
          );
        })}
      </div>
      {open ? <VocabEntry item={open} /> : <p className="muted small">Click a word to see its meaning, pronunciation and example.</p>}
    </div>
  );
}
