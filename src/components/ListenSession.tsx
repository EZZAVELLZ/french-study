"use client";

import { useMemo, useState } from "react";
import type { ListeningSession } from "@/data/types";
import { markListening } from "@/lib/progress";
import { SpeakButton } from "./SpeakButton";

export function ListenSession({
  session,
  distractors,
}: {
  session: ListeningSession;
  distractors: string[];
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [saved, setSaved] = useState(false);
  const item = session.items[index];

  const options = useMemo(() => {
    if (!item) return [];
    const others = distractors.filter((text) => text !== item.answerEn).slice(0, 2);
    return [item.answerEn, ...others].sort((a, b) => a.localeCompare(b));
  }, [item, distractors]);

  function finish(finalScore: number) {
    markListening(session.id, finalScore);
    setSaved(true);
  }

  if (!item) {
    return (
      <div className="card">
        <h1>{session.title}</h1>
        <p>
          Score: {score} / {session.items.length}
        </p>
        <button className="btn" type="button" onClick={() => finish(score)} disabled={saved}>
          {saved ? "Saved" : "Save listening"}
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="kicker">
        {session.title} · {index + 1} / {session.items.length}
      </div>
      <h1>Listen, then choose the meaning</h1>
      <p className="muted">Play the sentence. The French text stays hidden until you answer.</p>
      <SpeakButton text={item.promptFr} label="Play sentence" />
      {options.map((option) => {
        const className =
          picked === null ? "choice" : option === item.answerEn ? "choice correct" : picked === option ? "choice wrong" : "choice";
        return (
          <button
            key={option}
            type="button"
            className={className}
            onClick={() => {
              if (picked) return;
              setPicked(option);
              if (option === item.answerEn) setScore((value) => value + 1);
            }}
          >
            {option}
          </button>
        );
      })}
      {picked ? (
        <>
          <div className="example">
            <div>{item.promptFr}</div>
            <div className="muted">{item.answerEn}</div>
          </div>
          <div className="row" style={{ marginTop: 12 }}>
            <button
              className="btn"
              type="button"
              onClick={() => {
                setPicked(null);
                setIndex((value) => value + 1);
              }}
            >
              Next
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
