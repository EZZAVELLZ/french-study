"use client";

import { useState } from "react";
import { changeLabel, type PhraseChain, type PhraseItem } from "@/data/phrases";
import { markItem } from "@/lib/progress";
import { Fold } from "./Fold";
import { SpeakButton } from "./SpeakButton";
import { EnglishTranslation, FrenchText, useWeekFrench } from "./WeekFrench";

function SentenceCard({ item, index }: { item: PhraseItem; index: number }) {
  const startsInFrench = Boolean(item.startsInFrench);
  const week = useWeekFrench();
  const [shown, setShown] = useState(false);
  const [noted, setNoted] = useState(false);

  return (
    <article className="entry">
      <div className="kicker">
        Sentence {index + 1} · {changeLabel(item.change)}
      </div>
      {startsInFrench ? (
        <>
          <p className="sentence-fr"><FrenchText text={item.fr} /></p>
          <div className="row">
            <SpeakButton text={item.fr} label="Hear the sentence" />
          </div>
          {shown ? (
            week ? <EnglishTranslation fr={item.fr} en={item.en} /> : <p className="muted">{item.en}</p>
          ) : null}
        </>
      ) : (
        <>
          <p className="sentence-fr">{item.en}</p>
          {!shown ? <p className="muted small">Try the French, then reveal it.</p> : null}
          {shown ? (
            <>
              <p className="sentence-fr"><FrenchText text={item.fr} /></p>
              <div className="row">
                <SpeakButton text={item.fr} label="Hear the sentence" />
              </div>
              {week ? <EnglishTranslation fr={item.fr} en={item.en} /> : null}
            </>
          ) : null}
        </>
      )}
      {!shown ? (
        <button className="btn ghost" type="button" onClick={() => setShown(true)}>
          {startsInFrench ? "Show English" : "Show French"}
        </button>
      ) : null}
      {item.note && (shown || startsInFrench) ? <p className="small muted">{item.note}</p> : null}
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

export function SentencePractice({ chains, review = false }: { chains: PhraseChain[]; review?: boolean }) {
  return (
    <div>
      <p className="lede">
        {review
          ? "These are the sentences from the learning days just before this review. Most prompts are in English: try the French, then reveal it."
          : "Most prompts are in English: try the French, then reveal it. A few phrases start in French, so you can read them before you change one thing."}
      </p>
      {chains.map((chain) => (
        <Fold title={chain.title} key={chain.id}>
          <p className="lede">{chain.lead}</p>
          {chain.items.map((item, index) => (
            <SentenceCard key={item.id} item={item} index={index} />
          ))}
        </Fold>
      ))}
    </div>
  );
}
