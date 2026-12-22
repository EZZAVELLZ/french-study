"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { VocabItem } from "@/data/types";
import { markItem } from "@/lib/progress";
import { SpeakButton } from "./SpeakButton";

export function StudyDeck({
  items,
  title,
}: {
  items: VocabItem[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);
  const item = items[index];
  const remaining = items.length - index;

  const label = useMemo(() => {
    if (!item) return "";
    return item.category === "noun" && item.topic ? `Noun · ${item.topic}` : item.category;
  }, [item]);

  function mark(known: boolean) {
    if (!item) return;
    markItem(item.id, known);
    setDone((value) => value + 1);
    setRevealed(false);
    setIndex((value) => value + 1);
  }

  if (!item) {
    return (
      <div className="card">
        <h1>{title}</h1>
        <p>Session complete. {done} items reviewed.</p>
        <Link className="btn" href="/">
          Back to today
        </Link>
      </div>
    );
  }

  return (
    <div className="card flash">
      <div className="kicker">
        {title} · {index + 1} / {items.length} · {remaining} left
      </div>
      <div className="badge">{label}</div>
      <div className="french">{item.french}</div>
      <div className="pron">{item.pronunciation}</div>
      <div className="row">
        <SpeakButton text={item.french} label="Hear the word" />
        <SpeakButton text={item.exampleFr} label="Hear the sentence" />
      </div>
      {revealed ? (
        <>
          <p>
            <strong>{item.english}</strong>
          </p>
          {item.construction ? <p className="muted">Construction: {item.construction}</p> : null}
          <div className="example">
            <div>{item.exampleFr}</div>
            <div className="muted">{item.exampleEn}</div>
          </div>
          <div className="row">
            <button className="btn ghost" type="button" onClick={() => mark(false)}>
              Still learning
            </button>
            <button className="btn" type="button" onClick={() => mark(true)}>
              I know this
            </button>
          </div>
        </>
      ) : (
        <button className="btn" type="button" onClick={() => setRevealed(true)}>
          Show meaning
        </button>
      )}
    </div>
  );
}
