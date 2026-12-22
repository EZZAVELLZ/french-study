"use client";

import { useState } from "react";
import type { VocabItem } from "@/data/types";
import { markItem } from "@/lib/progress";
import { Fold } from "./Fold";
import { SpeakButton } from "./SpeakButton";

function SentenceCard({
  item,
  index,
  startsInFrench,
}: {
  item: VocabItem;
  index: number;
  startsInFrench: boolean;
}) {
  const [shown, setShown] = useState(false);
  const [noted, setNoted] = useState(false);
  const showFrench = startsInFrench || shown;
  const showEnglish = !startsInFrench || shown;

  return (
    <article className="entry">
      <div className="kicker">Sentence {index + 1}</div>
      {showFrench ? <p className="sentence-fr">{item.exampleFr}</p> : <p className="sentence-fr">{item.exampleEn}</p>}
      {showFrench ? (
        <div className="row">
          <SpeakButton text={item.exampleFr} label="Hear the sentence" />
        </div>
      ) : null}
      {showFrench && showEnglish ? <p className="muted">{startsInFrench ? item.exampleEn : item.exampleFr}</p> : null}
      {!shown ? (
        <button className="btn ghost" type="button" onClick={() => setShown(true)}>
          {startsInFrench ? "Show English" : "Show French"}
        </button>
      ) : null}
      {shown ? (
        <p className="small muted">
          {item.french} · {item.pronunciation} · {item.english}
        </p>
      ) : null}
      <button
        className="btn ghost note-btn"
        type="button"
        onClick={() => {
          markItem(item.id, true);
          setNoted(true);
        }}
      >
        {noted ? "Noted" : "Note this sentence"}
      </button>
    </article>
  );
}

export function SentencePractice({ items }: { items: VocabItem[] }) {
  const frenchFirst = items.filter((_, index) => index % 2 === 0);
  const englishFirst = items.filter((_, index) => index % 2 === 1);

  return (
    <div>
      <p className="lede">
        Some sentences start in French. Others start in English. Use the button to see the other language. Every sentence
        stays on this page.
      </p>
      <Fold title="Sentences that start in French">
        {frenchFirst.map((item) => (
          <SentenceCard key={item.id} item={item} index={items.indexOf(item)} startsInFrench />
        ))}
      </Fold>
      <Fold title="Sentences that start in English">
        {englishFirst.map((item) => (
          <SentenceCard key={item.id} item={item} index={items.indexOf(item)} startsInFrench={false} />
        ))}
      </Fold>
    </div>
  );
}
