"use client";

import { useState } from "react";
import type { GrammarTopic } from "@/data/types";
import { markGrammar } from "@/lib/progress";
import { SpeakButton } from "./SpeakButton";

export function GrammarLesson({ topic }: { topic: GrammarTopic }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [saved, setSaved] = useState(false);
  const score = topic.questions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0);
  const complete = Object.keys(answers).length === topic.questions.length;

  function save() {
    markGrammar(topic.id, score);
    setSaved(true);
  }

  return (
    <main>
      <div className="kicker">
        {topic.level} · Week {topic.week}
      </div>
      <h1>{topic.title}</h1>
      <p className="lede">{topic.summary}</p>
      {topic.sections.map((section) => (
        <section className="card" key={section.heading} style={{ marginBottom: 12 }}>
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
          {section.examples.map((example) => (
            <div className="example" key={example.fr} style={{ marginTop: 10 }}>
              <div>{example.fr}</div>
              <div className="muted">{example.en}</div>
              <SpeakButton text={example.fr} label="Hear" />
            </div>
          ))}
        </section>
      ))}
      <section className="card">
        <h2>Check</h2>
        {topic.questions.map((question, index) => (
          <div key={question.prompt} style={{ marginBottom: 16 }}>
            <p>
              <strong>{question.prompt}</strong>
            </p>
            {question.options.map((option, optionIndex) => {
              const chosen = answers[index];
              const className =
                chosen === undefined
                  ? "choice"
                  : optionIndex === question.answer
                    ? "choice correct"
                    : chosen === optionIndex
                      ? "choice wrong"
                      : "choice";
              return (
                <button
                  key={option}
                  type="button"
                  className={className}
                  onClick={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))}
                >
                  {option}
                </button>
              );
            })}
          </div>
        ))}
        {complete ? (
          <div className="row">
            <span>
              Score: {score} / {topic.questions.length}
            </span>
            <button className="btn" type="button" onClick={save}>
              Save progress
            </button>
            {saved ? <span className="muted">Saved.</span> : null}
          </div>
        ) : null}
      </section>
    </main>
  );
}
