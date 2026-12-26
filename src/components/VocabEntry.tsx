"use client";

import { useEffect, useState } from "react";
import { isIrregularInfinitive } from "@/data/irregular-verbs";
import type { VocabItem } from "@/data/types";
import { markItem, readProgress } from "@/lib/progress";
import { SpeakButton } from "./SpeakButton";
import { VerbForms } from "./VerbForms";
import { EnglishTranslation, FrenchText, isVocabPhrase, useWeekFrench } from "./WeekFrench";

export function VocabEntry({ item }: { item: VocabItem }) {
  const [noted, setNoted] = useState(false);
  const week = useWeekFrench();

  useEffect(() => {
    const row = readProgress().items.find((entry) => entry.item_id === item.id);
    setNoted(row?.status === "known");
  }, [item.id]);

  function note() {
    markItem(item.id, true);
    setNoted(true);
  }

  const irregularVerb = week && item.category === "verb" && isIrregularInfinitive(item.french);

  return (
    <article className="entry">
      <div className="entry-head">
        <div>
          <div className="french entry-french">
            {item.category === "adjective" || item.category === "noun" ? item.french : <FrenchText text={item.french} />}
          </div>
          {irregularVerb ? <span className="irregular-label">Irregular verb</span> : null}
          <div className="pron">{item.pronunciation}</div>
        </div>
        <div className="row">
          <SpeakButton text={item.french} label="Hear the word" />
          <SpeakButton text={item.exampleFr} label="Hear the sentence" />
        </div>
      </div>
      {week && isVocabPhrase(item) ? (
        <div className="entry-english">
          <EnglishTranslation fr={item.french} en={item.english} className="" />
        </div>
      ) : (
        <p className="entry-english">{item.english}</p>
      )}
      {item.construction ? (
        <p className="muted small">
          Construction: <FrenchText text={item.construction} />
        </p>
      ) : null}
      {item.category === "verb" ? <VerbForms french={item.french} week={item.week} /> : null}
      <div className="example">
        <div>
          <FrenchText text={item.exampleFr} />
        </div>
        <EnglishTranslation fr={item.exampleFr} en={item.exampleEn} />
      </div>
      <button className="btn ghost note-btn" type="button" onClick={note}>
        {noted ? "Noted" : "Note this word"}
      </button>
    </article>
  );
}
