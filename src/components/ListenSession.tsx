"use client";

import { useMemo, useState } from "react";
import type { ListeningSession } from "@/data/types";
import { markListening } from "@/lib/progress";
import { SpeakButton } from "./SpeakButton";

function optionsFor(answer: string, distractors: string[]): string[] {
  const others = distractors.filter((text) => text !== answer).slice(0, 2);
  return [answer, ...others].sort((a, b) => a.localeCompare(b));
}

export function ListenSession({
  session,
  distractors,
}: {
  session: ListeningSession;
  distractors: string[];
}) {
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const choices = useMemo(
    () => session.items.map((item) => optionsFor(item.answerEn, distractors)),
    [session.items, distractors],
  );
  const answered = session.items.filter((_, index) => picked[String(index)]).length;
  const score = session.items.filter((item, index) => picked[String(index)] === item.answerEn).length;
  const complete = answered === session.items.length;

  function finish() {
    markListening(session.id, score);
    setSaved(true);
  }

  return (
    <div className="card">
      <div className="kicker">
        {session.title} · {session.items.length} sentences
      </div>
      <h1>Listen, then choose the meaning</h1>
      <p className="muted">Play each sentence. The French text stays hidden until you answer. All of the questions are on this page.</p>
      <div className="question-stack">
        {session.items.map((item, index) => {
          const choice = picked[String(index)] ?? null;
          return (
            <article className="practice-block" key={`${item.itemId}-${index}`}>
              <p><strong>Question {index + 1}</strong></p>
              <SpeakButton text={item.promptFr} label="Play sentence" />
              {(choices[index] ?? []).map((option) => {
                const className =
                  choice === null ? "choice" : option === item.answerEn ? "choice correct" : choice === option ? "choice wrong" : "choice";
                return (
                  <button
                    key={option}
                    type="button"
                    className={className}
                    disabled={choice !== null}
                    onClick={() => {
                      if (choice) return;
                      setPicked((current) => ({ ...current, [String(index)]: option }));
                    }}
                  >
                    {option}
                  </button>
                );
              })}
              {choice ? (
                <div className="example">
                  <div>{item.promptFr}</div>
                  <div className="muted">{item.answerEn}</div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
      <p>Score: {score} / {session.items.length}</p>
      <button className="btn" type="button" onClick={finish} disabled={!complete || saved}>
        {saved ? "Saved" : "Save listening"}
      </button>
    </div>
  );
}
