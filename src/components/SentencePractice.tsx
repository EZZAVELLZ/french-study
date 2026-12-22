"use client";

import { useState } from "react";
import type { VocabItem } from "@/data/types";
import { markItem } from "@/lib/progress";
import { SpeakButton } from "./SpeakButton";

export function SentencePractice({ items }: { items: VocabItem[] }) {
  const [coverEnglish, setCoverEnglish] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [noted, setNoted] = useState<Record<string, boolean>>({});

  return (
    <div>
      <p className="lede">
        Read each sentence with its meaning. You can cover the English and try it yourself, then look again. Every sentence
        stays on this page.
      </p>
      <div className="row" style={{ marginBottom: 16 }}>
        <button className="btn ghost" type="button" onClick={() => setCoverEnglish((value) => !value)}>
          {coverEnglish ? "Show the English" : "Cover the English and try"}
        </button>
      </div>
      <div className="sentence-list">
        {items.map((item, index) => {
          const showEnglish = !coverEnglish || revealed[item.id];
          return (
            <article className="entry" key={item.id}>
              <div className="kicker">Sentence {index + 1}</div>
              <p className="sentence-fr">{item.exampleFr}</p>
              <div className="row">
                <SpeakButton text={item.exampleFr} label="Hear the sentence" />
              </div>
              {showEnglish ? (
                <p className="muted">{item.exampleEn}</p>
              ) : (
                <button
                  className="btn ghost"
                  type="button"
                  onClick={() => setRevealed((current) => ({ ...current, [item.id]: true }))}
                >
                  Show the meaning
                </button>
              )}
              <p className="small muted">
                {item.french} · {item.pronunciation} · {item.english}
              </p>
              <button
                className="btn ghost note-btn"
                type="button"
                onClick={() => {
                  markItem(item.id, true);
                  setNoted((current) => ({ ...current, [item.id]: true }));
                }}
              >
                {noted[item.id] ? "Noted" : "Note this sentence"}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
