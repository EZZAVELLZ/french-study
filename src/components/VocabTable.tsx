"use client";

import { useState } from "react";
import { isIrregularInfinitive, irregularSegments } from "@/data/irregular-verbs";
import type { VocabItem } from "@/data/types";
import { VocabEntry } from "./VocabEntry";
import { FrenchText, useWeekFrench } from "./WeekFrench";

export function VocabTable({ items }: { items: VocabItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = items.find((item) => item.id === openId) ?? null;
  const week = useWeekFrench();

  return (
    <div className="vocab-table-wrap">
      <div className="vocab-table" role="list">
        {items.map((item) => {
          const expanded = item.id === openId;
          const irregular =
            week &&
            (item.category === "verb"
              ? isIrregularInfinitive(item.french)
              : item.category !== "adjective" &&
                item.category !== "noun" &&
                irregularSegments(item.french).some((segment) => segment.irregular));
          return (
            <button
              key={item.id}
              type="button"
              className={expanded ? "word-btn open" : "word-btn"}
              aria-expanded={expanded}
              onClick={() => setOpenId(expanded ? null : item.id)}
            >
              {week && item.category !== "adjective" && (item.category !== "noun" || irregular) ? (
                <FrenchText text={item.french} />
              ) : (
                item.french
              )}
              {irregular ? <span className="irregular-label">Irregular verb</span> : null}
            </button>
          );
        })}
      </div>
      {open ? <VocabEntry item={open} /> : <p className="muted small">Click a word to see its meaning, pronunciation and example.</p>}
    </div>
  );
}
