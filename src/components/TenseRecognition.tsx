"use client";

import { useMemo, useState } from "react";
import { recognitionBank, type RecognitionQuestion } from "@/data/tense-builder";
import { recordTenseAnswer } from "@/lib/tense-progress";
import { SpeakButton } from "./SpeakButton";
import { TenseComparison } from "./TenseComparison";
import { comparisonInfinitiveFromQuestion } from "@/data/tense-comparisons";

const PAGE = 5;

function shuffle<T>(items: readonly T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function labelToTense(label: string) {
  const found = [
    ["Présent", "present"],
    ["Passé composé", "passe-compose"],
    ["Imparfait", "imparfait"],
    ["Futur proche", "futur-proche"],
    ["Futur simple", "futur-simple"],
    ["Conditionnel", "conditionnel"],
    ["Plus-que-parfait", "plus-que-parfait"],
    ["Futur antérieur", "futur-anterieur"],
    ["Conditionnel passé", "conditionnel-passe"],
    ["Passé simple", "passe-simple"],
  ] as const;
  return found.find((item) => item[0] === label)?.[1] ?? "present";
}

export function TenseRecognition() {
  const bank = useMemo(() => shuffle(recognitionBank()), []);
  const [page, setPage] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const questions = bank.slice(page * PAGE, page * PAGE + PAGE);
  const answered = questions.filter((question) => answers[question.id]).length;
  const score = bank.filter((question) => answers[question.id] === question.answer).length;
  const finished = page * PAGE >= bank.length;

  function choose(question: RecognitionQuestion, label: string) {
    if (answers[question.id]) return;
    setAnswers((current) => ({ ...current, [question.id]: label }));
    recordTenseAnswer(labelToTense(question.answer), "recognition", label === question.answer);
  }

  if (finished) {
    return (
      <main className="book">
        <p className="kicker">Tense recognition</p>
        <h1>Round finished</h1>
        <p className="lede">You recognised {score} out of {bank.length}. Recognising a tense is one skill. Tense Builder also practises meaning, forms, and sentences.</p>
        <button className="btn" type="button" onClick={() => window.location.reload()}>Start again</button>
      </main>
    );
  }

  return (
    <main className="book">
      <p className="kicker">Tense recognition · {page * PAGE + 1}–{page * PAGE + questions.length} of {bank.length}</p>
      <h1>Tense recognition</h1>
      <p className="lede">Five sentences are on the screen. Choose the tense for each one. The name of the tense is the answer, not the English meaning.</p>
      <div className="question-stack">
        {questions.map((question, index) => {
          const picked = answers[question.id];
          return (
            <article className="card quiz-card" key={question.id}>
              <p className="kicker">Question {page * PAGE + index + 1}</p>
              <p className="french" lang="fr">{question.french}</p>
              <SpeakButton text={question.french} label="Hear the French" />
              <div className="tense-choices">
                {question.choices.map((choice) => {
                  const state = !picked ? "" : choice === question.answer ? " correct" : choice === picked ? " wrong" : "";
                  return (
                    <button key={choice} type="button" className={`choice${state}`} disabled={Boolean(picked)} onClick={() => choose(question, choice)}>
                      {choice}
                    </button>
                  );
                })}
              </div>
              {picked ? (
                <>
                  <p className={picked === question.answer ? "feedback ok" : "feedback bad"}>
                    {picked === question.answer ? "Right." : `Not yet. This is ${question.answer}.`}
                    {picked !== question.answer ? " Look at the ending and the helper verb, then try the next sentence." : ""}
                  </p>
                  <TenseComparison
                    tense={labelToTense(question.answer)}
                    infinitive={comparisonInfinitiveFromQuestion(question.id)}
                    id={`compare-${question.id}`}
                  />
                </>
              ) : null}
            </article>
          );
        })}
      </div>
      {answered === questions.length ? (
        <div className="row" style={{ marginTop: 16 }}>
          <button className="btn" type="button" onClick={() => setPage((value) => value + 1)}>
            {page * PAGE + questions.length >= bank.length ? "Finish" : "Next five questions"}
          </button>
        </div>
      ) : (
        <p className="muted small" style={{ marginTop: 12 }}>{answered} of {questions.length} answered on this page.</p>
      )}
    </main>
  );
}
