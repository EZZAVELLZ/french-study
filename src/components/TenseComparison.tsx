"use client";

import { useState } from "react";
import { tenseComparison } from "@/data/tense-comparisons";

export function TenseComparison({
  tense,
  infinitive,
  id,
}: {
  tense: string;
  infinitive: string;
  id?: string;
}) {
  const comparison = tenseComparison(tense, infinitive);
  const [open, setOpen] = useState(false);
  const revealId = id ?? `compare-${comparison.tense}-${comparison.verb}`;

  return (
    <aside className="tense-compare">
      <h3>What&apos;s the difference?</h3>
      <p>{comparison.explanation}</p>
      <ul>
        {comparison.lines.map((item) => (
          <li key={`${item.label}-${item.french}`}>
            <span className="muted small">{item.label}: </span>
            <span className="french" lang="fr">
              {item.french}
            </span>
            {open ? <span> — {item.english}</span> : null}
          </li>
        ))}
      </ul>
      <div className="english-reveal">
        <button className="btn ghost" type="button" aria-controls={revealId} onClick={() => setOpen((value) => !value)}>
          {open ? "Hide English" : "Show English"}
        </button>
      </div>
      <span hidden id={revealId}>
        {open ? "English is shown." : "English is hidden."}
      </span>
    </aside>
  );
}

export function TenseComparisonList({
  items,
}: {
  items: { tense: string; infinitive: string }[];
}) {
  if (items.length === 0) return null;
  return (
    <div className="tense-compare-list">
      {items.map((item) => (
        <TenseComparison
          key={`${item.tense}-${item.infinitive}`}
          tense={item.tense}
          infinitive={item.infinitive}
          id={`compare-${item.tense}-${item.infinitive}`}
        />
      ))}
    </div>
  );
}
