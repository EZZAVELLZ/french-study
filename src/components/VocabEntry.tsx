"use client";

import { useEffect, useState } from "react";
import type { VocabItem } from "@/data/types";
import { markItem, readProgress } from "@/lib/progress";
import { SpeakButton } from "./SpeakButton";
import { VerbForms } from "./VerbForms";

export function VocabEntry({ item }: { item: VocabItem }) {
  const [noted, setNoted] = useState(false);

  useEffect(() => {
    const row = readProgress().items.find((entry) => entry.item_id === item.id);
    setNoted(row?.status === "known");
  }, [item.id]);

  function note() {
    markItem(item.id, true);
    setNoted(true);
  }

  return (
    <article className="entry">
      <div className="entry-head">
        <div>
          <div className="french entry-french">{item.french}</div>
          <div className="pron">{item.pronunciation}</div>
        </div>
        <div className="row">
          <SpeakButton text={item.french} label="Hear the word" />
          <SpeakButton text={item.exampleFr} label="Hear the sentence" />
        </div>
      </div>
      <p className="entry-english">{item.english}</p>
      {item.construction ? <p className="muted small">Construction: {item.construction}</p> : null}
      {item.category === "verb" ? <VerbForms french={item.french} week={item.week} /> : null}
      <div className="example">
        <div>{item.exampleFr}</div>
        <div className="muted">{item.exampleEn}</div>
      </div>
      <button className="btn ghost note-btn" type="button" onClick={note}>
        {noted ? "Noted" : "Note this word"}
      </button>
    </article>
  );
}
