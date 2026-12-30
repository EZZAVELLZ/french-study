"use client";

import { useState } from "react";
import type { GrammarQuestion, GrammarTopic } from "@/data/types";
import { markGrammar } from "@/lib/progress";
import { Fold } from "./Fold";
import { SpeakButton } from "./SpeakButton";
import { EnglishTranslation, FrenchText, MixedFrenchText } from "./WeekFrench";

function QuestionList({
  questions,
  answers,
  onAnswer,
  offset,
}: {
  questions: GrammarQuestion[];
  answers: Record<number, number>;
  onAnswer: (index: number, option: number) => void;
  offset: number;
}) {
  return (
    <>
      {questions.map((question, index) => {
        const answerIndex = offset + index;
        const chosen = answers[answerIndex];
        return (
          <div key={question.prompt} className="practice-block">
            <p>
              <strong>{chosen === undefined ? question.prompt : <MixedFrenchText text={question.prompt} />}</strong>
            </p>
            {question.explain ? <p className="muted">{question.explain}</p> : null}
            {question.options.map((option, optionIndex) => {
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
                  onClick={() => onAnswer(answerIndex, optionIndex)}
                >
                  {chosen === undefined ? option : <MixedFrenchText text={option} />}
                </button>
              );
            })}
          </div>
        );
      })}
    </>
  );
}

export function GrammarLesson({
  topic,
  embedded = false,
  sections,
  practice = true,
  parts = true,
}: {
  topic: GrammarTopic;
  embedded?: boolean;
  sections?: number[];
  practice?: boolean;
  parts?: boolean;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [saved, setSaved] = useState(false);
  const partQuestions = parts ? (topic.partQuestions ?? []) : [];
  const shownSections = sections ? topic.sections.filter((_, index) => sections.includes(index)) : topic.sections;
  const shownQuestions = practice ? topic.questions : [];
  const allQuestions = [...shownQuestions, ...partQuestions];
  const score = allQuestions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0);
  const complete = allQuestions.length > 0 && Object.keys(answers).length === allQuestions.length;

  function save() {
    markGrammar(topic.id, score);
    setSaved(true);
  }

  const body = (
    <>
      <div className="kicker">
        {topic.level} · Week {topic.week}
      </div>
      {embedded ? null : <h1>{topic.title}</h1>}
      <p className="lede"><MixedFrenchText text={topic.summary} /></p>
      {shownSections.map((section) => (
        <Fold title={section.heading} key={section.heading} className="reading" open={!embedded}>
          <p><MixedFrenchText text={section.body} /></p>
          {section.forms?.map((item) => (
            <div className="form-card" key={item.form}>
              <div className="form-name"><FrenchText text={item.form} /></div>
              <div className="muted">{item.meaning}</div>
              <div className="example">
                <div><FrenchText text={item.fr} /></div>
                <EnglishTranslation fr={item.fr} en={item.en} />
              </div>
              <SpeakButton text={item.fr} label="Hear" />
            </div>
          ))}
          {section.examples.map((example) => (
            <div className="example" key={example.fr}>
              <div><FrenchText text={example.fr} /></div>
              <EnglishTranslation fr={example.fr} en={example.en} />
              <SpeakButton text={example.fr} label="Hear" />
            </div>
          ))}
        </Fold>
      ))}
      {shownQuestions.length ? (
        <Fold title="Practice" open={!embedded}>
          <p className="muted">Answer on this page. The explanation stays above.</p>
          <QuestionList questions={shownQuestions} answers={answers} onAnswer={(index, option) => setAnswers((current) => ({ ...current, [index]: option }))} offset={0} />
        </Fold>
      ) : null}
      {partQuestions.length ? (
        <Fold title="Find the parts" open={!embedded}>
          <p className="muted">
            Each question names a part of the sentence and explains that name in plain English. Choose the word that matches.
          </p>
          <QuestionList
            questions={partQuestions}
            answers={answers}
            onAnswer={(index, option) => setAnswers((current) => ({ ...current, [index]: option }))}
            offset={shownQuestions.length}
          />
        </Fold>
      ) : null}
      {complete ? (
        <div className="row">
          <span>
            Score: {score} / {allQuestions.length}
          </span>
          <button className="btn" type="button" onClick={save}>
            Save progress
          </button>
          {saved ? <span className="muted">Saved.</span> : null}
        </div>
      ) : null}
    </>
  );

  if (embedded) {
    return (
      <Fold title={topic.title} className="grammar-chapter">
        {body}
      </Fold>
    );
  }
  return <main>{body}</main>;
}
