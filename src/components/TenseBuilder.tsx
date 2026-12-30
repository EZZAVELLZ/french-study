"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BUILDER_LESSONS,
  BUILDER_TENSES,
  SKILLS,
  frenchForm,
  lessonById,
  type BuilderLesson,
  type BuilderTense,
  type LessonStep,
} from "@/data/tense-builder";
import { checkTypedAnswer } from "@/data/verb-practice";
import {
  dueReviews,
  markLesson,
  readTenseProgress,
  recordTenseAnswer,
  skillPercent,
  tenseMastered,
  type TenseProgress,
} from "@/lib/tense-progress";
import { SpeakButton } from "./SpeakButton";

const STAGE_TITLES: Record<number, string> = {
  1: "Stage 1 · Present, past forms, and going to",
  2: "Stage 2 · Imparfait, the two pasts, and futur simple",
  3: "Stage 3 · Conditionnel, si clauses, and plus-que-parfait",
  4: "Stage 4 · Subjonctif, futur antérieur, and conditionnel passé",
  5: "Stage 5 · Passé simple, for reading",
};

function shuffle<T>(items: readonly T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function answersMatch(input: string, expected: string): "right" | "close" | "wrong" {
  return checkTypedAnswer(input, [expected]).result;
}

function QuestionCard({
  step,
  tense,
  hints,
  onDone,
}: {
  step: LessonStep;
  tense: BuilderTense;
  hints: boolean;
  onDone: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<"right" | "close" | "wrong" | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [repair, setRepair] = useState(false);
  const choices = useMemo(() => (step.choices ? shuffle(step.choices) : []), [step]);
  const expected = step.answer ?? "";

  function finish(next: "right" | "close" | "wrong") {
    setResult(next);
    const correct = next === "right" || next === "close";
    recordTenseAnswer(step.tense ?? tense, step.skill ?? "meaning", correct);
    if (!correct) setRepair(true);
    else onDone(true);
  }

  return (
    <article className="card quiz-card">
      <p className="quiz-prompt">{step.prompt}</p>
      {step.french && step.kind !== "listen" ? <p className="french" lang="fr">{step.french}</p> : null}
      {step.french ? <SpeakButton text={step.french} label="Hear the French" /> : null}
      {step.kind === "listen" ? <p className="muted small">The French stays hidden until you answer.</p> : null}

      {step.kind === "choice" || step.kind === "listen" ? (
        <div>
          {choices.map((choice) => {
            const state = result === null ? "" : choice === expected ? " correct" : choice === picked ? " wrong" : "";
            return (
              <button
                key={choice}
                type="button"
                className={`choice${state}`}
                disabled={result !== null}
                onClick={() => {
                  setPicked(choice);
                  finish(choice === expected ? "right" : "wrong");
                }}
              >
                {choice}
              </button>
            );
          })}
        </div>
      ) : null}

      {step.kind === "type" ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (result || typed.trim().length === 0) return;
            finish(answersMatch(typed, expected));
          }}
        >
          <label className="small" htmlFor={`answer-${step.id}`}>Your answer</label>
          <input
            id={`answer-${step.id}`}
            className="verb-input"
            value={typed}
            disabled={result !== null}
            onChange={(event) => setTyped(event.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
          {result === null ? (
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn" type="submit" disabled={typed.trim().length === 0}>Check</button>
            </div>
          ) : null}
        </form>
      ) : null}

      {hints && result === null ? (
        <div className="row" style={{ marginTop: 8 }}>
          <button className="btn ghost" type="button" onClick={() => setHintLevel((value) => Math.min(2, value + 1))}>
            {hintLevel === 0 ? "Hint" : "Another hint"}
          </button>
          {hintLevel >= 1 && step.hint ? <span className="muted small">{step.hint}</span> : null}
          {hintLevel >= 2 ? <span className="muted small">It starts with {expected.slice(0, Math.min(2, expected.length))}.</span> : null}
        </div>
      ) : null}

      {result === "right" || result === "close" ? <p className="feedback ok">{result === "close" ? "Close. Check the accents. " : "Right. "}{step.explain}</p> : null}
      {result === "wrong" ? <p className="feedback bad">Not yet. The answer is {expected}.</p> : null}
      {repair ? (
        <div className="notice" style={{ marginTop: 12 }}>
          <p>{step.explain}</p>
          <p>Simpler example: {step.simpler}</p>
          {step.retryVerb ? <p lang="fr">The same pattern with {step.retryVerb}: {frenchForm(step.retryVerb, step.tense ?? tense)}</p> : null}
        </div>
      ) : null}
      {result ? (
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn" type="button" onClick={() => onDone(result === "right" || result === "close")}>Continue</button>
        </div>
      ) : null}
    </article>
  );
}

function LessonView({ lesson, onExit }: { lesson: BuilderLesson; onExit: () => void }) {
  const [phase, setPhase] = useState<"steps" | "assessment" | "done">("steps");
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<Record<string, boolean>>({});
  const [retry, setRetry] = useState<LessonStep | null>(null);
  const step = retry ?? lesson.steps[index];

  function advance() {
    if (index + 1 < lesson.steps.length) setIndex((value) => value + 1);
    else setPhase("assessment");
  }

  if (phase === "done") {
    return (
      <main className="book">
        <p className="kicker">Tense Builder · Stage {lesson.stage}</p>
        <h1>{lesson.title}</h1>
        <p className="lede">Assessment: {score} out of {lesson.assessment.length}. A tense is not mastered from recognising its name alone.</p>
        <button className="btn" type="button" onClick={onExit}>Back to Tense Builder</button>
      </main>
    );
  }

  if (phase === "assessment") {
    const complete = lesson.assessment.every((item) => answered[item.id] !== undefined);
    const currentScore = lesson.assessment.filter((item) => answered[item.id]).length;
    return (
      <main className="book">
        <p className="kicker">Tense Builder · short assessment</p>
        <h1>{lesson.title}</h1>
        <p className="lede">Five questions, with no hints. Answer them on this page.</p>
        <div className="question-stack">
          {lesson.assessment.map((item) => (
            <QuestionCard
              key={item.id}
              step={item}
              tense={lesson.tense}
              hints={false}
              onDone={(correct) => setAnswered((current) => ({ ...current, [item.id]: correct }))}
            />
          ))}
        </div>
        {complete ? (
          <div className="row" style={{ marginTop: 16 }}>
            <button
              className="btn"
              type="button"
              onClick={() => {
                markLesson(lesson.id, currentScore);
                setScore(currentScore);
                setPhase("done");
              }}
            >
              Finish lesson
            </button>
          </div>
        ) : null}
      </main>
    );
  }

  if (!step) return null;

  return (
    <main className="book">
      <p className="kicker">Tense Builder · Stage {lesson.stage} · step {index + 1} of {lesson.steps.length}</p>
      <h1>{lesson.title}</h1>
      <p className="lede">{lesson.blurb}</p>
      {step.kind === "show" ? (
        <article className="card">
          <p className="french" lang="fr">{step.french}</p>
          {step.french ? <SpeakButton text={step.french} label="Hear the French" /> : null}
          <p>{step.english}</p>
          <p className="muted">{step.explain}</p>
          <button className="btn" type="button" onClick={advance}>Continue</button>
        </article>
      ) : (
        <QuestionCard
          key={step.id}
          step={step}
          tense={lesson.tense}
          hints
          onDone={(correct) => {
            if (!correct && !retry && step.retryVerb) {
              const nextTense = step.tense ?? lesson.tense;
              setRetry({
                id: `${step.id}-retry`,
                kind: "type",
                skill: "construction",
                tense: nextTense,
                prompt: `Same pattern, different verb. Write the form for ${step.retryVerb}.`,
                answer: frenchForm(step.retryVerb, nextTense),
                explain: step.explain,
                simpler: frenchForm(step.retryVerb, nextTense),
              });
              return;
            }
            setRetry(null);
            advance();
          }}
        />
      )}
      <p style={{ marginTop: 16 }}>
        <button className="btn ghost" type="button" onClick={onExit}>Back to Tense Builder</button>
      </p>
    </main>
  );
}

export function TenseBuilder() {
  const [progress, setProgress] = useState<TenseProgress>({ tenses: {}, lessons: {} });
  const [lessonId, setLessonId] = useState<string | null>(null);

  useEffect(() => {
    setProgress(readTenseProgress());
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("lesson");
    if (requested && lessonById(requested)) setLessonId(requested);
  }, []);

  const lesson = lessonId ? lessonById(lessonId) : undefined;
  const due = dueReviews(progress);

  if (lesson) {
    return (
      <LessonView
        lesson={lesson}
        onExit={() => {
          setLessonId(null);
          setProgress(readTenseProgress());
          window.history.replaceState(null, "", "/tense-builder/");
        }}
      />
    );
  }

  return (
    <main className="book">
      <p className="kicker">Guided tense practice</p>
      <h1>Tense Builder</h1>
      <p className="lede">
        Short lessons, one idea at a time. You see a sentence you know, change one part, and then say it yourself.
        Each lesson ends with five questions and no hints.
      </p>
      <p>
        <Link href="/tense-recognition/">Tense recognition</Link>
        {" · "}
        <Link href="/verbs/">Verbs</Link>
      </p>

      <section className="contents-block">
        <h2>Progress</h2>
        <p className="muted small">
          A tense counts as mastered only when recognition, meaning, conjugation, and sentence construction are all steady.
          Recognising the name is not enough. Listening is tracked on its own.
        </p>
        {due.length ? <p className="notice">{due.length} reviews are due.</p> : <p className="muted small">No reviews are due yet.</p>}
        <div className="tense-dashboard">
          {BUILDER_TENSES.map((tense) => {
            const record = progress.tenses[tense.id];
            return (
              <article className="card" key={tense.id}>
                <h3>{tense.label}</h3>
                <p className="small">{tenseMastered(progress, tense.id) ? "Mastered" : "Still building"}</p>
                {SKILLS.map((skill) => (
                  <div key={skill.id} className="skill-row">
                    <span>{skill.label}</span>
                    <span className="muted small">{skillPercent(record?.[skill.id])}%</span>
                    <div className="bar"><span style={{ width: `${skillPercent(record?.[skill.id])}%` }} /></div>
                  </div>
                ))}
              </article>
            );
          })}
        </div>
      </section>

      {[1, 2, 3, 4, 5].map((stage) => (
        <section className="contents-block" key={stage}>
          <h2>{STAGE_TITLES[stage]}</h2>
          <ol className="contents-list">
            {BUILDER_LESSONS.filter((item) => item.stage === stage).map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="contents-row lesson-row"
                  onClick={() => {
                    setLessonId(item.id);
                    window.history.replaceState(null, "", `/tense-builder/?lesson=${item.id}`);
                  }}
                >
                  <span className="contents-num">{index + 1}</span>
                  <span>
                    <strong>{item.title}</strong>
                    <span className="muted">
                      {item.blurb}
                      {progress.lessons[item.id]?.completed ? ` · finished, ${progress.lessons[item.id].score}/5` : ""}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </main>
  );
}
